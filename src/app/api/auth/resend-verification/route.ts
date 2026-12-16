import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { sendConsentEmail } from "@/lib/consent";
import { fail } from "@/lib/http";
import { rateLimit } from "@/lib/rate-limit";

/** Sends the signed-in parent a new consent confirmation link. */
export async function POST() {
  const user = await getCurrentUser();
  if (!user) return fail(401, "Please log in.");
  if (user.parent.emailVerifiedAt) return NextResponse.json({ ok: true, already: true });
  if (!rateLimit(`resend-verify:${user.parent.id}`, 3, 60 * 60_000).ok) {
    return fail(429, "We've sent a few already. Check your spam folder, or try again in an hour.");
  }
  try {
    await sendConsentEmail(user.parent, user.learner?.name ?? "your child");
  } catch {
    return fail(502, "We couldn't send the email right now. Please try again later.");
  }
  return NextResponse.json({ ok: true });
}
