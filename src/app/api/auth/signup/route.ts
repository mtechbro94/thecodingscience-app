import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import { setSession } from "@/lib/auth";
import { fail, parseBody } from "@/lib/http";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { purgeUnverifiedAccounts, sendConsentEmail } from "@/lib/consent";

const schema = z.object({
  parentName: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8).max(200),
  learnerName: z.string().trim().min(1).max(60),
  grade: z.coerce.number().int().min(5).max(12),
  consent: z.literal(true),
});

export async function POST(req: Request) {
  if (!rateLimit(`signup:${clientIp(req)}`, 5, 60 * 60_000).ok) {
    return fail(429, "Too many sign-ups from this network. Please try again later.");
  }
  const body = await parseBody(req, schema);
  if (!body) return fail(400, "Please fill in every field (password: 8+ characters) and give parental consent.");

  if (await db.parent.findUnique({ where: { email: body.email } })) {
    return fail(409, "An account with this email already exists. Try logging in.");
  }

  const parent = await db.parent.create({
    data: {
      name: body.parentName,
      email: body.email,
      passwordHash: await bcrypt.hash(body.password, 12),
      consentAt: new Date(),
      learners: { create: { name: body.learnerName, grade: body.grade } },
    },
    include: { learners: true },
  });

  await setSession({ parentId: parent.id, learnerId: parent.learners[0].id });
  try {
    await sendConsentEmail(parent, body.learnerName);
  } catch (e) {
    // The account still works; the dashboard offers "resend".
    console.error("Consent email failed", e);
  }
  await purgeUnverifiedAccounts().catch(() => {});
  return NextResponse.json({ ok: true });
}
