
import { auth } from "@/lib/auth";

export async function getTaskList(){
  const url = 'http://localhost:3000/api/tasks';
  const tokenResponse = await auth?.getAccessToken();
  const accessToken = tokenResponse.token;

  try {
    const response = await fetch(url, {
      headers: {
        'authorization': `Bearer ${accessToken}`,
      }
    });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    
    const tasks = await response.json();

    return tasks;
  } catch (error) {
    console.error(error.message);
  }
  
}