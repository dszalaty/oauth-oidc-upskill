import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

import { checkAuthSession } from "./proxy/auth";
 
export function proxy(request: NextRequest) {
  // const sessionId = checkAuthSession(request)

  // if (!sessionId) {
  //   const authorizeEndpointUrl = new URL("https://dsxebia.uk.auth0.com/authorize")
  //   const authorizeParams = new URLSearchParams({
  //     response_type: 'code',
  //     client_id: 'GpHJF79CAz2IHCAR6s8E0mRwrrw140sS',
  //     scope: 'openid email profile',
  //     redirect_uri: 'http://localhost:3000/auth/callback'
  //   })
  //   authorizeEndpointUrl.search = authorizeParams.toString()

  //   return NextResponse.redirect(authorizeEndpointUrl)




  //   // return NextResponse.redirect("https://dsxebia.uk.auth0.com/authorize?response_type=code&client_id=GpHJF79CAz2IHCAR6s8E0mRwrrw140sS&redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fauth%2Fcallback&scope=openid")
  // }
}
 
// Supports both a single string value or an array of matchers
export const config = {
  matcher: ['/profile/:path*', '/auth/login'],
}