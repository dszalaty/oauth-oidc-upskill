// 'use client'

// import { routerServerGlobal } from "next/dist/server/lib/router-utils/router-server-context"
import { cookies } from "next/headers"
import Link from "next/link"
import Image from 'next/image'
import { jwtDecode } from "jwt-decode";

export default async function Home() {
  const cookieStore = await cookies()
  const idToken = cookieStore.get('id_token')
  let idTokenPayload


  if(idToken !== undefined) {
    idTokenPayload = jwtDecode(idToken.value)
  }

  return (
    <div>
      <h1>Welcome!</h1>
      <div>
        {!idToken ? (
          <div>
            <p>You're not logged in</p>
            <p><Link href="/auth/login">Log in</Link> or <Link href="/auth/register">Register</Link></p>
          </div>
        ) : (
          <div>
            <p>You're logged in as {idTokenPayload.nickname}</p>
            <div>
              <Image
                src={idTokenPayload.picture}
                width={100}
                height={120}
                alt="Avatar"
              />
            </div>
            <p><a href="/auth/logout">Log out</a></p>
          </div>  
        )}
      </div>
    </div>
  )
}

