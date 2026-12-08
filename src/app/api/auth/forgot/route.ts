import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { z } from "zod";
import { db } from "@/lib/db";
import { sendEmail } from "@/lib/email";
import { siteUrl } from "@/lib/certificate";
import { fail, parseBody } from "@/lib/http";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const schema = z.object({ email: z.string().trim().toLowerCase().email() });
const TTL_MS = 60 * 60_000; // 1 hour

/** Emails a one-time reset link. Always answers "ok" so emails can't be probed. */
export async function POST(req: Request) {
  const body = await parseBody(req, schema);
  if (!body) return fail(400, "Enter a valid email.");
  if (!rateLimit(`forgot:${clientIp(req)}`, 5, 15 * 60_000).ok) {
    return fail(429, "Too many requests. Please wait a few minutes.");
  }

  const parent = await db.parent.findUnique({ where: { email: body.email } });
  if (parent) {
    const token = crypto.randomBytes(32).toString("base64url");
    await db.passwordResetToken.create({
      data: {
        parentId: parent.id,
        tokenHash: crypto.createHash("sha256").update(token).digest("hex"),
        expiresAt: new Date(Date.now() + TTL_MS),
      },
    });
    await sendEmail({
      to: parent.email,
      subject: "Reset your The Coding Science password",
      text: `Hi ${parent.name},\n\nUse this link to set a new password (valid for 1 hour):\n${siteUrl()}/reset-password?token=${token}\n\nIf you didn't ask for this, you can ignore this email.`,
    });
  }
  return NextResponse.json({ ok: true });
}
