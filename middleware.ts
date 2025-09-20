import { auth } from "@/auth"

export default auth((req) => {
  const { nextUrl } = req
  const isLoggedIn = !!req.auth

  // Protected routes
  const isProtectedRoute = nextUrl.pathname.startsWith('/profile')

  if (isProtectedRoute && !isLoggedIn) {
    return Response.redirect(new URL('/auth/signin', nextUrl))
  }

  return
})

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
