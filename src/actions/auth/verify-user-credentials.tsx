'use server'

import bcrypt from 'bcrypt';
import postgres from 'postgres';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

const sql = postgres(process.env.POSTGRES_URL!);

export async function verifyUserCredentials(formData: FormData) {
  const cookieStore = await cookies();
  const username = formData.get('username');
  const password = formData.get('password');

  
  const result = await sql`
    SELECT id, username, password FROM users
    WHERE username=${username}
  `;

  const userRecord = result[0];

  const hash = userRecord.password;
  
  if(bcrypt.compareSync(password,hash)) {
    const jwtSecret = process.env.JWT_SECRET;

    const tokenPayload = {
      preferred_username: userRecord.username
    }

    var idToken = jwt.sign(
      tokenPayload,
      jwtSecret,
      {
        issuer: 'oauth-oidc-upskill',
        subject: userRecord.id.toString(),
        expiresIn: '1 day',
        audience: 'oauth-oidc-upskill'
    });

    var decoded = jwt.verify(idToken,jwtSecret);
    console.log(idToken,decoded);

    cookieStore.set('id_token',idToken,{secure: true,httpOnly: true});
    
    redirect('/');
  }
}