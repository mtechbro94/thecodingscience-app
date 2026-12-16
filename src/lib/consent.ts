import "server-only";
import crypto from "node:crypto";
import { db } from "@/lib/db";
import { sendEmail } from "@/lib/email";
import { siteUrl } from "@/lib/certificate";

// Verifiable parental consent ("email plus"): the parent ticks consent at
// sign-up, then confirms it from a link sent to their inbox. Until confirmed,
// nothing is saved about the child beyond the sign-up form, and unconfirmed
// accounts are removed after UNVERIFIED_TTL_DAYS.

const TOKEN_TTL_MS = 48 * 60 * 60_000; // 48 hours
export const UNVERIFIED_TTL_DAYS = 7;

export const hashToken = (token: string) => crypto.createHash("sha256").update(token).digest("hex");

/** Creates a fresh confirmation token and emails the parent a link to it. */
export async function sendConsentEmail(parent: { id: string; name: string; email: string }, learnerName: string) {
  const token = crypto.randomBytes(32).toString("base64url");
  await db.emailVerificationToken.create({
    data: { parentId: parent.id, tokenHash: hashToken(token), expiresAt: new Date(Date.now() + TOKEN_TTL_MS) },
  });
  const site = siteUrl();
  await sendEmail({
    to: parent.email,
    subject: "Please confirm your child's The Coding Science account",
    text: [
      `Hi ${parent.name},`,
      ``,
      `Someone (hopefully you) created a The Coding Science account for ${learnerName} using this email address.`,
      ``,
      `Because learners may be under 13, we need a parent or guardian to confirm before we save any learning activity.`,
      ``,
      `What we keep: your name, email and password (encrypted); your child's first name, grade, lesson progress and certificates.`,
      `What we don't do: no ads, no selling data, no public profiles, and children can't message anyone.`,
      ``,
      `To give consent, open this link and press "I confirm" (valid for 48 hours):`,
      `${site}/verify-email?token=${token}`,
      ``,
      `Full privacy policy: ${site}/privacy`,
      `You can delete the account and all of your child's data at any time: ${site}/delete-account`,
      ``,
      `If you didn't sign up, ignore this email. The account will be deleted automatically in ${UNVERIFIED_TTL_DAYS} days.`,
    ].join("\n"),
  });
}

/** Removes accounts whose parent never confirmed consent. Cheap; run opportunistically. */
export async function purgeUnverifiedAccounts() {
  const cutoff = new Date(Date.now() - UNVERIFIED_TTL_DAYS * 24 * 60 * 60_000);
  await db.parent.deleteMany({ where: { emailVerifiedAt: null, createdAt: { lt: cutoff } } });
}
