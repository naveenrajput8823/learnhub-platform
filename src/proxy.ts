
import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Temporary frontend session check
  const accessToken = request.cookies.get("learnhub_access_token")?.value;

  const privateRoutes = [
    "/dashboard",
    "/my-learning",
    "/community",
    "/profile",
    "/settings",
  ];

  const guestOnlyRoutes = [
    "/login",
    "/register",
    "/forgot-password",
  ];

  const isPrivateRoute = privateRoutes.some(
    (route) =>
      pathname === route || pathname.startsWith(`${route}/`)
  );

  const isGuestOnlyRoute = guestOnlyRoutes.some(
    (route) =>
      pathname === route || pathname.startsWith(`${route}/`)
  );

  // User is not logged in: block private pages
  if (isPrivateRoute && !accessToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // User is already logged in: redirect away from auth pages
  if (isGuestOnlyRoute && accessToken) {
    return NextResponse.redirect(
      new URL("/dashboard", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/my-learning/:path*",
    "/community/:path*",
    "/profile/:path*",
    "/settings/:path*",
    "/login",
    "/register",
    "/forgot-password",
  ],
};
