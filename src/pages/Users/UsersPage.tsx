import { Link, useLoaderData } from "react-router-dom";
import type { UserTypes } from "../../types/types";

export const userLoader = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();
    return users;
}


function UsersPage() {
    const users = useLoaderData() as UserTypes[];
    return (
        <>
            <h1>Users</h1>
            <ul>
                {users.map(user => (
                    <li key={user.id}>
                        <Link to={`/users/${user.id}`}>{user.name}</Link>

                    </li>
                ))}
            </ul>
        </>
    )
}

export default UsersPage