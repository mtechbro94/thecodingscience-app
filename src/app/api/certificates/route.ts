import { NextResponse } from "next/server";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { newCertificateCode } from "@/lib/certificate";
import { fail, parseBody } from "@/lib/http";
import { allLessons, getCourse, isAuthored } from "@/content";

const schema = z.object({ courseSlug: z.string() });

/** Issue a certificate once every lesson in the course is complete. */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user?.learner) return fail(401, "Please log in.");
  if (!user.parent.emailVerifiedAt) return fail(403, "Please confirm parental consent from the email we sent first.");
  const body = await parseBody(req, schema);
  const course = body && getCourse(body.courseSlug);
  if (!course) return fail(404, "Course not found.");

  const lessons = allLessons(course);
  if (!lessons.every(isAuthored)) return fail(400, "This course is still being produced. Certificates open when it's complete.");

  const learnerId = user.learner.id;
  const existing = await db.certificate.findUnique({ where: { learnerId_courseSlug: { learnerId, courseSlug: course.slug } } });
  if (existing) return NextResponse.json({ code: existing.code });

  const done = await db.lessonProgress.count({ where: { learnerId, courseSlug: course.slug } });
  if (done < lessons.length) return fail(400, `Finish all lessons first (${done}/${lessons.length} done).`);

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const cert = await db.certificate.create({
        data: {
          code: newCertificateCode(),
          learnerId,
          courseSlug: course.slug,
          learnerName: user.learner.name,
          courseTitle: course.title,
        },
      });
      return NextResponse.json({ code: cert.code });
    } catch (e) {
      // Retry only on a (very unlikely) code collision.
      if (!(e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")) throw e;
    }
  }
  return fail(500, "Could not issue certificate, please try again.");
}
