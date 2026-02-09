import { headers } from 'next/headers'

export default async function LoginPage() {
  const headersList = await headers();
  const idToken = headersList.get('id_token');

  if(idToken !== undefined) {
    idTokenPayload = jwtDecode(idToken.value);
  }
  else {
    return;
  }


  return(
    <div>
      <p>Name: {idTokenPayload.nickname}</p>
      <div>
        <Image
          src={idTokenPayload.picture}
          width={100}
          height={120}
          alt="Avatar"
        />
      </div>
    </div>
  );
}