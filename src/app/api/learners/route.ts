import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getSession, setSession } from "@/lib/auth";
import { fail, parseBody } from "@/lib/http";
import { MAX_LEARNERS } from "@/lib/plans";

const AVATARS = ["🦊", "🐼", "🦁", "🐯", "🐨", "🐸", "🦉", "🐙"];

const createSchema = z.object({
  name: z.string().trim().min(1).max(60),
  grade: z.coerce.number().int().min(5).max(12),
});

/** Add a learner profile (child) to the parent account. */
export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return fail(401, "Please log in.");
  const body = await parseBody(req, createSchema);
  if (!body) return fail(400, "Enter a name and a grade from 5 to 12.");

  const parent = await db.parent.findUnique({ where: { id: session.parentId }, select: { emailVerifiedAt: true } });
  if (!parent?.emailVerifiedAt) return fail(403, "Please confirm parental consent from the email we sent first.");

  const count = await db.learner.count({ where: { parentId: session.parentId } });
  if (count >= MAX_LEARNERS) return fail(400, `You can add up to ${MAX_LEARNERS} learners.`);

  const learner = await db.learner.create({
    data: { parentId: session.parentId, name: body.name, grade: body.grade, avatar: AVATARS[count % AVATARS.length] },
  });
  await setSession({ parentId: session.parentId, learnerId: learner.id });
  return NextResponse.json({ ok: true });
}

const switchSchema = z.object({ learnerId: z.string().min(1) });

/** Switch the active learner profile. */
export async function PUT(req: Request) {
  const session = await getSession();
  if (!session) return fail(401, "Please log in.");
  const body = await parseBody(req, switchSchema);
  if (!body) return fail(400, "Missing learner.");

  const learner = await db.learner.findFirst({ where: { id: body.learnerId, parentId: session.parentId } });
  if (!learner) return fail(404, "Learner not found.");
  await setSession({ parentId: session.parentId, learnerId: learner.id });
  return NextResponse.json({ ok: true });
}
