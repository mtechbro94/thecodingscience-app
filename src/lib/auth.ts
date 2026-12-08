import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { db } from "./db";

const COOKIE = "tcs_session";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export type Session = { parentId: string; learnerId: string | null };

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s) {
    if (process.env.NODE_ENV === "production") throw new Error("AUTH_SECRET is not set");
    return new TextEncoder().encode("dev-only-insecure-secret-change-me");
  }
  return new TextEncoder().encode(s);
}

export async function setSession(session: Session) {
  const token = await new SignJWT({ lid: session.learnerId })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(session.parentId)
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function clearSession() {
  (await cookies()).delete(COOKIE);
}

export async function getSession(): Promise<Session | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    if (!payload.sub) return null;
    return { parentId: payload.sub, learnerId: (payload.lid as string | null) ?? null };
  } catch {
    return null;
  }
}

/** Loads the signed-in parent and the active learner profile (if any). */
export async function getCurrentUser() {
  const session = await getSession();
  if (!session) return null;
  const parent = await db.parent.findUnique({
    where: { id: session.parentId },
    include: { learners: { orderBy: { createdAt: "asc" } } },
  });
  if (!parent) return null;
  const learner = parent.learners.find((l) => l.id === session.learnerId) ?? parent.learners[0] ?? null;
  return { parent, learner };
}
