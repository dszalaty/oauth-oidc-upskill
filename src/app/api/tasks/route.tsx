import { identifySubject } from '../lib/auth';
import { NextRequest, NextResponse } from 'next/server';
import postgres from 'postgres';
import { unauthorized, forbidden } from '../lib/problem-details';

const sql = postgres(process.env.POSTGRES_URL!);

export async function GET(request: NextRequest) {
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

  const result = await sql`
    SELECT * FROM tasks
    WHERE performer=${subject}
  `;

  return new NextResponse(JSON.stringify(result), {
    status: 200,
    headers: { 'content-type': 'application/json' }
  }); 
}

export async function POST(request: NextRequest) {
  var subject : string = "";

  try {
    subject = await identifySubject(request);
  } catch (error) {
    switch (error.cause) {
      case 'Missing authorization header':
        return unauthorized('Each API request must specify authorizaiton header');
      case 'Invalid token':
        return unauthorized('The access token specified in the request must be a valid JWT token issued by a recognized Identiy Provider.');
      default:
        console.log(error.cause);
    }
  }

  const body = await request.json();

  if(subject != body.performer) {
    console.log('A task for a user may only be created by that user.')
    return forbidden('A task for a user may only be created by that user.');
  }

  const task = {
    performer: body.performer,
    title: body.title,
    dueDate: body.dueDate,
    isDone: body.isDone ?? false
  }

  const result = await sql`
    INSERT INTO tasks (
      performer,
      title,
      due_date,
      is_done
    )
    VALUES (
      ${body.performer},
      ${body.title},
      ${body.dueDate},
      ${body.isDone ?? false}
    )
    RETURNING *
  `;

  return new NextResponse(JSON.stringify(result[0]), {
    status: 201,
    headers: { 'content-type': 'application/json' }
  }); 
}