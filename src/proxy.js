import { NextResponse } from "next/server";
import { DEMO_MODE } from "@/lib/demoAuth";
import { REFRESH_COOKIE } from "@/lib/sessionCookies";

export function proxy(req) {
  // Server actions check the cookies themselves
  if (req.headers.has("next-action")) return NextResponse.next();

  if (DEMO_MODE || req.cookies.get(REFRESH_COOKIE)?.value) {
    return NextResponse.next();
  }
  return NextResponse.redirect(new URL("/login", req.url));
}

export const config = {
  matcher: ["/dashboard/:path*"], // protects all /dashboard/* routes
};