import { NextResponse, type NextRequest } from "next/server";

// Fast redirect for signed-out visitors. Pages still verify the session
// server-side, so this is a UX shortcut, not the security boundary.
export function middleware(req: NextRequest) {
  if (!req.cookies.has("tcs_session")) {
    const url = new URL("/login", req.url);
    url.searchParams.set("next", req.nextUrl.pathname + req.nextUrl.search);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/dashboard/:path*"] };
