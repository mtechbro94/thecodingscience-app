import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { fail, parseBody } from "@/lib/http";
import { hashToken } from "@/lib/consent";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const schema = z.object({ token: z.string().min(10).max(200) });

/**
 * Records the parent's consent from the emailed link. This is a POST (the
 * page has an "I confirm" button) so link scanners that prefetch URLs can't
 * give consent on the parent's behalf.
 */
export async function POST(req: Request) {
  if (!rateLimit(`verify:${clientIp(req)}`, 20, 15 * 60_000).ok) {
    return fail(429, "Too many attempts. Please wait a few minutes.");
  }
  const body = await parseBody(req, schema);
  if (!body) return fail(400, "This link is incomplete.");

  const record = await db.emailVerificationToken.findUnique({ where: { tokenHash: hashToken(body.token) } });
  if (!record || record.usedAt || record.expiresAt < new Date()) {
    return fail(400, "This link is invalid or has expired. Log in and ask for a new one from your dashboard.");
  }

  const now = new Date();
  await db.$transaction([
    db.parent.update({ where: { id: record.parentId }, data: { emailVerifiedAt: now, consentAt: now } }),
    db.emailVerificationToken.updateMany({ where: { parentId: record.parentId, usedAt: null }, data: { usedAt: now } }),
  ]);
  return NextResponse.json({ ok: true });
}
