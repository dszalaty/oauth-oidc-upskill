// import { Button } from '@/app/ui/button';
import { NextRequest } from 'next/server';
import { verifyUserCredentials } from '@/actions/auth/verify-user-credentials'
import Link from "next/link"


export default function LoginForm() {

  return (
    <form action={verifyUserCredentials}>
      <p>Log in or <Link href="/auth/register">Register</Link></p>
      <label>username</label>
      <input type="text" name="username" required/>
      <label>password</label>
      <input type="password" name="password" required/>
      <button type="submit">Submit</button>
    </form>
  );
}

// const LoginForm = ({originUrl}) => {
//   const verifyUserCredentialsWithOriginUrl = verifyUserCredentials.bind(null,originUrl);

//   return (
//     <form action={verifyUserCredentialsWithOriginUrl}>
//       <p>Log in or <Link href="/auth/register">Register</Link></p>
//       <label>username</label>
//       <input type="text" name="username" required/>
//       <label>password</label>
//       <input type="password" name="password" required/>
//       <button type="submit">Submit</button>
//     </form>
//   );
// }

// export default LoginForm;