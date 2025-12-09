import { type NextRequest, NextResponse } from "next/server"

export function middleware(request: NextRequest) {
  // This middleware can be extended for route protection
  // For now, we rely on client-side auth checks with useAuth hook
  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*"],
}
