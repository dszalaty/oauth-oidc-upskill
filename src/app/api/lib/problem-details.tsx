import { NextResponse } from 'next/server';

interface ProblemDetails {
  title?: string;
  details?: string;
}

export function unauthorized(details: string){
  return NextResponse.json(
    {
      title: 'Submitted request lacks valid authentication credentials for the target resource.',
      details: details,
    },
    {status: 401}
  );
}

export function forbidden(details: string){
  return NextResponse.json(
    {
      title: 'Authenticated user is not authorized to perform requested operation on the target resource.',
      details: details,
    },
    {status: 401}
  );
}

export function notFound(details: string){
  return NextResponse.json(
    {
      title: 'The requested resource cannot be located.',
      details: details
    },
    {status: 404}
  );
}