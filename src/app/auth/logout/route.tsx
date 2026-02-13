import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { cookies } from "next/headers"


export async function GET(request: NextRequest) {
  const cookieStore = await cookies()
  

  // let idToken
  // if(cookieStore.has('id_token')) {
  //   idToken = cookieStore.get('id_token')
  // } else {
  //   idToken = "taz"
  // }
  const idToken = (await cookies()).get("id_token")?.value ?? null;
  // const idTokenValue = idToken ? idToken.value : "bar"

  console.log(idToken ? idToken : "")

  const logoutUrl = new URL('https://dsxebia.uk.auth0.com/oidc/logout')
  const logoutParams = new URLSearchParams({
    post_logout_redirect_uri: 'http://localhost:3000',
    id_token_hint: idToken? null
  })
  logoutUrl.search = logoutParams.toString()

  const response = NextResponse.redirect(logoutUrl)

  cookieStore.delete('id_token')

  return response

}