import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const session = req.cookies.get("session")?.value;
  let user = null;

  if (session) {
    try {
      user = JSON.parse(session);
    } catch {
      user = null;
    }
  }

  const { pathname } = req.nextUrl;

  // Protect retailer pages
  if (pathname.startsWith("/retailer") && (!user || user.role !== "retailer")) {
    return NextResponse.redirect(new URL("/auth/retailer-login", req.url));
  }

  // Protect customer pages
  if (pathname.startsWith("/customer") && (!user || user.role !== "customer")) {
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }

  // Protect cart page
  if (pathname.startsWith("/cart") && (!user || user.role !== "customer")) {
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/retailer/:path*", "/customer/:path*", "/cart"],
};
