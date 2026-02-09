'use server'

import bcrypt from 'bcrypt';
import postgres from 'postgres';
import { redirect } from 'next/navigation'

const sql = postgres(process.env.POSTGRES_URL!);

export async function submitRegistrationForm(formData: FormData) {
  // const rawFormData = {
    const username = formData.get('username');
    const password = bcrypt.hashSync(formData.get('password'),10);
  // }
  const registrationDate = new Date().toISOString().split('T')[0];

  // console.log(rawFormData);

  await sql`
    INSERT INTO users (username, password, registration_date)
    VALUES (${username}, ${password}, ${registrationDate})
  `;  

  redirect('/auth/login');
}