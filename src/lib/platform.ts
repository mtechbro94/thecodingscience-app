import "server-only";
import { cookies } from "next/headers";

/**
 * The Android app (a Trusted Web Activity) opens `/?app=android`; middleware turns
 * that into this cookie so every later page knows it is running inside the app.
 */
export const APP_COOKIE = "tcs_app";

/**
 * Google Play requires Play Billing for digital goods sold inside an app. The
 * Android app is therefore consumption-only: families who already have a pass
 * can log in and learn, but nothing is sold (or linked to for purchase) in-app.
 */
export async function isAndroidApp(): Promise<boolean> {
  return (await cookies()).get(APP_COOKIE)?.value === "android";
}
