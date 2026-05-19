import { routes } from "@/lib/routes";
import { auth } from "@/server/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const { pathname, origin, search } = req.nextUrl;
  const user = req.auth?.user;
  const isAuthenticated = !!req.auth;
  const isAuthPage = pathname.startsWith("/auth");
  // If the user is authenticated and trying to access an auth page, redirect them
  if (isAuthenticated && isAuthPage) {
    if (user?.role === "user") {
      const redirectUrl = new URL(routes.dashboard.root, origin); // Redirect to dashboard
      return NextResponse.redirect(redirectUrl);
    }
  }

  // If the user is not authenticated and trying to access a protected page, redirect them to login
  if (!isAuthenticated && !isAuthPage) {
    const callbackUrl = encodeURIComponent(`${origin}${pathname}${search}`);
    return NextResponse.redirect(
      new URL(`${routes.auth.login}?callbackUrl=${callbackUrl}`, origin),
    ); // Redirect to login
  }

  // Allow the request to proceed
  return NextResponse.next();
});

// Matcher configuration
export const config = {
  matcher: ["/auth/:path*", "/dashboard/:path*"],
};
