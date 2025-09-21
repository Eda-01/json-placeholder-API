import { Link, useLoaderData, type LoaderFunctionArgs } from "react-router-dom"
import type { UserTodoTypes } from "../../types/types";


// eslint-disable-next-line react-refresh/only-export-components
export const todosLoader = async({params} : LoaderFunctionArgs) => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}/todos`);
    const todos = await response.json();
    return todos;
}


function Todos() {

  const todos = useLoaderData() as UserTodoTypes[];
  return (
     <>
     <h2>Todos</h2>
     <ul>
        {todos.map((todos) => (
            <li key={todos.id}>
            <Link to= {`users/${todos.userId}/todos/${todos.id}`}>{todos.title} </Link>
            </li>
        ))
    }
     </ul>
     </>
  )
}

export default Todos