import { auth } from "@/auth";

const PROTECTED_ROUTES = ["/profile", "/users/:path*"];

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;

  // Protected routes

  const isProtectedRoute = PROTECTED_ROUTES.some((route) => {
    if (route.includes(":path*")) {
      return nextUrl.pathname.startsWith(route.split(":path*")[0]);
    }
    return nextUrl.pathname.startsWith(route);
  });

  if (isProtectedRoute && !isLoggedIn) {
    return Response.redirect(new URL("/auth/signin", nextUrl));
  }

  return;
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
