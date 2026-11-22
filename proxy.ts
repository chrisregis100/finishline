import { NextResponse, type NextRequest } from "next/server";

const protectedPaths = [
  "/today",
  "/plan",
  "/check-in",
  "/reviews",
  "/finish",
  "/refund",
  "/profile",
  "/onboarding",
  "/goal",
  "/admin",
  "/install",
  "/reminders",
];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const needsAuth = protectedPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`));
  if (!needsAuth) return NextResponse.next();
  const hasSession = request.cookies.getAll().some((cookie) => cookie.name.includes("session_token"));
  if (hasSession) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = "/sign-in";
  url.searchParams.set("next", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icons|sw.js|manifest.webmanifest).*)"],
};
