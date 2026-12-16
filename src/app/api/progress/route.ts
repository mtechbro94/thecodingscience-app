import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { hasActivePass } from "@/lib/access";
import { fail, parseBody } from "@/lib/http";
import { findLesson, getCourse, isAuthored, isFreeModule, maxScore } from "@/content";

const schema = z.object({
  courseSlug: z.string(),
  lessonSlug: z.string(),
  score: z.number().int().min(0),
});

/** Record a completed lesson for the active learner. */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user?.learner) return fail(401, "Log in to save progress.");
  if (!user.parent.emailVerifiedAt) return fail(403, "Please confirm parental consent from the email we sent first.");
  const body = await parseBody(req, schema);
  if (!body) return fail(400, "Bad request.");

  const course = getCourse(body.courseSlug);
  const found = course && findLesson(course, body.lessonSlug);
  if (!course || !found || !isAuthored(found.lesson)) return fail(404, "Lesson not found.");
  if (!isFreeModule(found.moduleIndex) && !(await hasActivePass(user.parent.id))) {
    return fail(402, "This lesson needs a pass.");
  }

  const max = maxScore(found.lesson);
  const score = Math.min(body.score, max);
  const key = { learnerId: user.learner.id, courseSlug: course.slug, lessonSlug: found.lesson.slug };

  // Keep the best score if the lesson is replayed.
  const existing = await db.lessonProgress.findUnique({ where: { learnerId_courseSlug_lessonSlug: key } });
  await db.lessonProgress.upsert({
    where: { learnerId_courseSlug_lessonSlug: key },
    create: { ...key, score, maxScore: max },
    update: { score: Math.max(score, existing?.score ?? 0), maxScore: max },
  });
  return NextResponse.json({ ok: true });
}
