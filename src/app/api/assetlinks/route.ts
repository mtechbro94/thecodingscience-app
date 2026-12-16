import { NextResponse } from "next/server";

/**
 * Served at /.well-known/assetlinks.json (see the rewrite in next.config.ts).
 * Proves to Android that the Play app owns this domain, so the Trusted Web
 * Activity runs full-screen without a browser address bar.
 *
 * ANDROID_SHA256_FINGERPRINTS is a comma-separated list. Include both your upload
 * key and the "App signing key" from Play Console → Setup → App integrity.
 */
export function GET() {
  const pkg = process.env.ANDROID_PACKAGE_NAME;
  const fingerprints = (process.env.ANDROID_SHA256_FINGERPRINTS ?? "")
    .split(",")
    .map((f) => f.trim().toUpperCase())
    .filter(Boolean);

  const body =
    pkg && fingerprints.length
      ? [
          {
            relation: ["delegate_permission/common.handle_all_urls"],
            target: { namespace: "android_app", package_name: pkg, sha256_cert_fingerprints: fingerprints },
          },
        ]
      : [];

  return NextResponse.json(body, { headers: { "Cache-Control": "public, max-age=3600" } });
}
