// src/pages/Users/TodosDetail.tsx
import { useLoaderData, type LoaderFunctionArgs } from "react-router-dom";

export const todoDetailLoader = async ({ params }: LoaderFunctionArgs) => {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/todos/${params.todoId}`
  );
  if (!response.ok) {
    throw new Response("Todo not found", { status: 404 });
  }
  return response.json();
};

function TodosDetail() {
  const todo = useLoaderData() as {
    id: number;
    title: string;
    completed: boolean;
  };

  return (
    <div>
      <h2>Todo Detail</h2>
      <p><b>ID:</b> {todo.id}</p>
      <p><b>Title:</b> {todo.title}</p>
      <p><b>Status:</b> {todo.completed ? "✅ Completed" : "❌ Not Completed"}</p>
    </div>
  );
}

export default TodosDetail;
