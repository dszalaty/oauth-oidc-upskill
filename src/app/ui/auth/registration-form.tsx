// import { Button } from '@/app/ui/button';
import { submitRegistrationForm } from '@/actions/auth/submit-registration-form'
import Link from "next/link"


export default function RegistrationForm() {
  return (
    <form action={submitRegistrationForm}>
      <p>Register or <Link href="/auth/login">Log in</Link></p>
      <label>username</label>
      <input type="text" name="username" required/>
      <label>password</label>
      <input type="password" name="password" required/>
      <button type="submit">Submit</button>
    </form>
  );
}