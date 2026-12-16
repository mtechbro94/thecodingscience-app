import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import { clearSession, getSession } from "@/lib/auth";
import { fail, parseBody } from "@/lib/http";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  password: z.string().min(1),
  confirm: z.literal("DELETE"),
});

/**
 * Permanently deletes the signed-in parent account. Learner profiles, progress,
 * certificates and tokens are removed by the schema's cascades. Purchases are
 * kept for tax records, with parentId set to NULL (anonymised).
 * Required by Google Play's account-deletion policy.
 */
export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session) return fail(401, "Please log in first.");
  const body = await parseBody(req, schema);
  if (!body) return fail(400, "Enter your password and type DELETE to confirm.");

  if (!rateLimit(`delete:${clientIp(req)}:${session.parentId}`, 5, 15 * 60_000).ok) {
    return fail(429, "Too many attempts. Please wait a few minutes and try again.");
  }

  const parent = await db.parent.findUnique({ where: { id: session.parentId } });
  if (!parent) {
    await clearSession();
    return fail(404, "This account no longer exists.");
  }
  if (!(await bcrypt.compare(body.password, parent.passwordHash))) {
    return fail(401, "Wrong password.");
  }

  await db.parent.delete({ where: { id: parent.id } });
  await clearSession();
  return NextResponse.json({ ok: true });
}
