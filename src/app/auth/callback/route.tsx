import type { NextRequest } from 'next/server'
import type { NextApiRequest, NextApiResponse } from 'next'
import { NextResponse } from 'next/server'


export async function GET(request: NextRequest) {

  const authorizationCode = request.nextUrl.searchParams.get('code')

  // const tokenEndpointUrl = new URL()

  const tokenRequest = {
      grant_type: 'authorization_code',
      client_id: 'GpHJF79CAz2IHCAR6s8E0mRwrrw140sS',
      client_secret: 'g1VWNtR_xiswQp9Xka3SHek2XFmFqBVM7wnxam6J5B9gvn3ywqukXeagj0UJDkIp',
      code: authorizationCode? authorizationCode : '',
      redirect_uri: 'http://localhost:3000/auth/callback'
    }

  const authenticationResponse = await fetch('https://dsxebia.uk.auth0.com/oauth/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams(tokenRequest)
  })

  const tokenResponse = await authenticationResponse.json();

  const accessToken = tokenResponse.access_token
  const idToken = tokenResponse.id_token
  

  let response = NextResponse.redirect(new URL('/', request.nextUrl))
  response.cookies.set('id_token',idToken,{secure: true,httpOnly: true})
  return response
}