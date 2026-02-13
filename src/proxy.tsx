import type { NextRequest } from 'next/server'
import { auth } from '@/lib/auth'
 
export async function proxy(request: NextRequest) {
  return await auth.middleware(request);
}

export const config = {
  matcher: [
    // '/profile/:path*', '/auth/login',
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)"
  ],
};