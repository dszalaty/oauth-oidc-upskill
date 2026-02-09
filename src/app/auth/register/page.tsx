import RegistrationForm from '@/app/ui/auth/registration-form';
// import { submitRegistrationForm } from '@/actions/auth/submit-registration-form'

export default async function RegistrationPage() {
  // async function submitRegistrationForm(formData: FormData) {
  //   'use server'

  //   const rawFormData = {
  //     username: formData.get('username'),
  //     password: formData.get('password'),
  //   }

  //   //update

  // }

  // return (
  //   <form action={submitRegistrationForm}>
  //       <label>username</label>
  //       <input type="text" name="username" required/>
  //       <label>password</label>
  //       <input type="password" name="password" required/>
  //       <button type="submit">Submit</button>
  //   </form>
  // )

  return(
    <RegistrationForm />
  );

}