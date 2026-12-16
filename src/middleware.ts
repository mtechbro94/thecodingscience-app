import { NextResponse, type NextRequest } from "next/server";

const APP_COOKIE = "tcs_app";

export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  // The Android app launches `/?app=android`. Remember that for the whole session
  // so purchase flows can be hidden inside the app (Google Play billing policy).
  if (searchParams.get("app") === "android") {
    const clean = req.nextUrl.clone();
    clean.searchParams.delete("app");
    const res = NextResponse.redirect(clean);
    res.cookies.set(APP_COOKIE, "android", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
    return res;
  }

  // Fast redirect for signed-out visitors. Pages still verify the session
  // server-side, so this is a UX shortcut, not the security boundary.
  if (pathname.startsWith("/dashboard") && !req.cookies.has("tcs_session")) {
    const url = new URL("/login", req.url);
    url.searchParams.set("next", pathname + req.nextUrl.search);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

// Run on pages only: skip API routes, Next internals and static files.
export const config = { matcher: ["/((?!api|_next/static|_next/image|brand|sw.js|icons|favicon.ico|.*\\.(?:png|jpg|svg|ico|json|webmanifest|js)$).*)"] };
