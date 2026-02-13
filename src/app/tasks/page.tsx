'use server'

import { getAccessToken } from "@auth0/nextjs-auth0";
import { AccessTokenError } from "@auth0/nextjs-auth0/errors";

import { getTaskList } from '@/app/lib/tasks'

export default async function Products() {
  // try {
  //   const accessToken = await getAccessToken();
  //   console.log(AccessToken);
  // } catch (error) {
  //   console.log(error.cause);
  // }

  const taskList = await getTaskList();

  return (
    <div>
      <table>
        <tr>
          <td>Id</td>
          <td>Title</td>
          <td>Due date</td>
          <td>Is done?</td>
        </tr>
        {taskList.map((taskListItem) => (
          <tr>
          <td key={taskListItem.id}>{taskListItem.id}</td>
          <td key={taskListItem.title}>{taskListItem.title}</td>
          <td key={taskListItem.due_date}>{taskListItem.due_date}</td>
          <td key={taskListItem.is_done}>{taskListItem.is_done == true? 'yes' : 'no'}</td>
        </tr>
        )
      )}
      </table>
    </div>
  ); 
}