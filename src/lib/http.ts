import { NextResponse } from "next/server";
import type { ZodSchema } from "zod";

export const fail = (status: number, error: string) => NextResponse.json({ error }, { status });

export async function parseBody<T>(req: Request, schema: ZodSchema<T>): Promise<T | null> {
  try {
    const r = schema.safeParse(await req.json());
    return r.success ? r.data : null;
  } catch {
    return null;
  }
}
