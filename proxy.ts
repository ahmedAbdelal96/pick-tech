import { withAuth } from "next-auth/middleware"
import { NextRequest, NextResponse } from "next/server"

const authMiddleware = withAuth(
  function onSuccess(req) {
    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        if (
          req.nextUrl.pathname.startsWith("/_next") ||
          req.nextUrl.pathname.startsWith("/api") ||
          req.nextUrl.pathname.startsWith("/static") ||
          req.nextUrl.pathname.includes(".")
        ) {
          return true
        }

        const isAuthPage = req.nextUrl.pathname.includes("/auth")
        const isDashboard = req.nextUrl.pathname.includes("/dashboard")

        if (isAuthPage) return true
        if (isDashboard) return !!token
        return true
      },
    },
  }
)

export default function proxy(req: NextRequest) {
  const publicPathnameRegex = /^\/(?:api|_next|static|.*\\..*)(?:$|\/)/;
  if (publicPathnameRegex.test(req.nextUrl.pathname)) {
      return NextResponse.next()
  }
  return (authMiddleware as any)(req)
}

export const config = {
  matcher: ['/((?!api|_next|static|.*\\..*).*)']
}