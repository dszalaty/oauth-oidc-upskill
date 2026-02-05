// import type { NextRequest } from 'next/server'
// import { NextResponse } from 'next/server'

// // import { redirect } from "next/navigation";

// // export async function authorize() {
// //   console.log("foo")
// //   redirect('https://dsxebia.uk.auth0.com/authorize?response_type=token&client_id=GpHJF79CAz2IHCAR6s8E0mRwrrw140sS&redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fauth%2Fcallback')
  
// // }

// export function authorize(request: NextRequest) {
//   const sessionId = checkAuthSession(request)

//   if (!sessionId) {
//     return NextResponse.redirect("https://dsxebia.uk.auth0.com/authorize?response_type=token&client_id=GpHJF79CAz2IHCAR6s8E0mRwrrw140sS&redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fauth%2Fcallback")
//   }
// }