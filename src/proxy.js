import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { DEMO_MODE } from "@/lib/demoAuth";

export async function proxy(req) {
  // Demo mode: no backend/JWT. Role protection happens in dashboard/layout.jsx
  if (DEMO_MODE) {
    return NextResponse.next();
  }

  const cks = await cookies();
  const token = cks.get("jwtToken")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (req.nextUrl.pathname.startsWith("/admin") && decoded.role !== "admin") {
      return NextResponse.redirect(new URL("/unauthorized", req.url));
    }

    return NextResponse.next();
  } catch (err) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = {
  matcher: ["/dashboard/:path*"], // protects all /dashboard/* routes
};
