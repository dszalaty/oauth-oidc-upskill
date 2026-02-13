import { identifySubject } from '../../lib/auth';
import { NextRequest, NextResponse } from 'next/server';
import postgres from 'postgres';
import { unauthorized, notFound } from '../../lib/problem-details';

const sql = postgres(process.env.POSTGRES_URL!);

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
){
  var subject = '';

  try {
    subject = await identifySubject(request);
  } catch (error) {
    switch (error.cause) {
      case 'Missing authorization header':
        return unauthorized('Each API request must specify authorizaiton header');
      case 'Invalid token':
        return unauthorized('The access token specified in the request must be a valid JWT token issued by a recognized Identiy Provider.');
    }
  }

  const id = (await params).id;
  const result = await sql`
    SELECT * FROM tasks
    WHERE id=${id} AND performer=${subject}
  `;

  if(result.length!=1){
    return notFound(`The task with ${id} cannot be located.`);
  }

  return new NextResponse(JSON.stringify(result), {
    status: 200,
    headers: { 'content-type': 'application/json' }
  }); 

}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
){
  var subject = '';

  try {
    subject = await identifySubject(request);
  } catch (error) {
    switch (error.cause) {
      case 'Missing authorization header':
        return unauthorized('Each API request must specify authorizaiton header');
      case 'Invalid token':
        return unauthorized('The access token specified in the request must be a valid JWT token issued by a recognized Identiy Provider.');
    }
  }

  const id = (await params).id;
  const result = await sql`
    DELETE FROM tasks
    WHERE id=${id} AND performer=${subject}
    RETURNING *
  `;

  if(result.length!=1){
    return notFound(`The task with ${id} cannot be located.`);
  }

  return new NextResponse(`Task ${id} successfully deleted.`, {
    status: 200,
    headers: { 'content-type': 'application/json' }
  }); 
}