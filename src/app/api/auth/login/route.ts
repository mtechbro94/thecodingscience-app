import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import { setSession } from "@/lib/auth";
import { fail, parseBody } from "@/lib/http";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1),
});

export async function POST(req: Request) {
  const body = await parseBody(req, schema);
  if (!body) return fail(400, "Enter your email and password.");

  // 10 attempts per 15 minutes per IP+email slows down password guessing.
  if (!rateLimit(`login:${clientIp(req)}:${body.email}`, 10, 15 * 60_000).ok) {
    return fail(429, "Too many attempts. Please wait a few minutes and try again.");
  }

  const parent = await db.parent.findUnique({
    where: { email: body.email },
    include: { learners: { orderBy: { createdAt: "asc" }, take: 1 } },
  });
  if (!parent || !(await bcrypt.compare(body.password, parent.passwordHash))) {
    return fail(401, "Wrong email or password.");
  }

  await setSession({ parentId: parent.id, learnerId: parent.learners[0]?.id ?? null });
  return NextResponse.json({ ok: true });
}
