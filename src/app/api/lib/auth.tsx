import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { createRemoteJWKSet, jwtVerify, decodeJwt} from 'jose';



type Handler = ( request: NextRequest, context?: any) => Promise<NextResponse>;

export function auth(handler: Handler): Handler {
  return async (request) => {
    const headerList = await headers();
    const authorization = (await headers()).get('Authorization') ?? null;

    if(!authorization) {
      return NextResponse.json(
        {
          title: 'Submitted request lacks valid authentication credentials for the target resource.',
          details: 'Each API request must specify authorizaiton header',
        },
        {status: 401}
      );
    }

    return handler(request);

  };
}



export async function identifySubject(request: NextRequest) {
  const headerList = await headers();
  const authorization = (await headers()).get('Authorization') ?? null;

  if(!authorization) {
    throw new Error('unauthorized', { cause: 'Missing authorization header'});
  }
  
  const accessToken = authorization.slice(7);
  
  try {
    const JWKS = createRemoteJWKSet(new URL('https://dsxebia.uk.auth0.com/.well-known/jwks.json'))
    const { payload, protectedHeader } = await jwtVerify(accessToken, JWKS, {
      issuer: 'https://dsxebia.uk.auth0.com/',
      audience: 'oauth-and-oidc-upskill',
    })
  } catch (error) {
    throw new Error('unauthorized', { cause: 'Invalid token'});
  }

  const subject = decodeJwt(accessToken).sub ?? null;

  if(!subject){
    throw new Error('unauthorized', { cause: 'Invalid token'});
  }

  return subject;
}