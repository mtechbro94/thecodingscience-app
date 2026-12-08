import { NextResponse } from "next/server";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import { setSession } from "@/lib/auth";
import { fail, parseBody } from "@/lib/http";

const schema = z.object({ token: z.string().min(10), password: z.string().min(8).max(200) });

/** Sets a new password from a valid, unused reset token and signs the parent in. */
export async function POST(req: Request) {
  const body = await parseBody(req, schema);
  if (!body) return fail(400, "Password must be at least 8 characters.");

  const tokenHash = crypto.createHash("sha256").update(body.token).digest("hex");
  const record = await db.passwordResetToken.findUnique({
    where: { tokenHash },
    include: { parent: { include: { learners: { orderBy: { createdAt: "asc" }, take: 1 } } } },
  });
  if (!record || record.usedAt || record.expiresAt < new Date()) {
    return fail(400, "This reset link is invalid or has expired. Please request a new one.");
  }

  await db.$transaction([
    db.parent.update({ where: { id: record.parentId }, data: { passwordHash: await bcrypt.hash(body.password, 12) } }),
    db.passwordResetToken.update({ where: { id: record.id }, data: { usedAt: new Date() } }),
  ]);
  await setSession({ parentId: record.parentId, learnerId: record.parent.learners[0]?.id ?? null });
  return NextResponse.json({ ok: true });
}
