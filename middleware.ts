import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const clerkEnabled =
  Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) &&
  String(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY).startsWith("pk_") &&
  Boolean(process.env.CLERK_SECRET_KEY);

export function middleware(req: NextRequest) {
  if (!clerkEnabled) return NextResponse.next();

  const pathname = req.nextUrl.pathname;
  const publicRoutes = ["/", "/sign-in", "/sign-up", "/api/health"];
  const isPublic = publicRoutes.some((r) => pathname === r || pathname.startsWith(`${r}/`));

  const hasSession = Boolean(req.cookies.get("__session")?.value);
  if (!isPublic && !hasSession) {
    const url = new URL("/sign-in", req.url);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
