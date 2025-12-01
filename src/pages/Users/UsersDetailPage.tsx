import { Link, Outlet, useLoaderData, useParams, type LoaderFunctionArgs } from 'react-router-dom'
import type { UserDetailTypes } from '../../types/types';


// eslint-disable-next-line react-refresh/only-export-components
export const userDetailLoader = async ({ params }: LoaderFunctionArgs) => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`);
    const userDetail = await response.json();
    return userDetail;
}

function UsersDetailPage() {

    const userDetailRoutes = [
        {
            route: "posts",
            name: "Posts"
        },
        {
            route: "albums",
            name: "Albums"
        },
        {
            route: "todos",
            name: "Todos"
        }
    ]
    const userDetail = useLoaderData() as UserDetailTypes;
    const { userId } = useParams();
    return (
        <>
            <h1>{userDetail.name}</h1>
            <p>Username: {userDetail.username}</p>
            <p>Email: {userDetail.email}</p>
            <nav>
                <ul>
                    {userDetailRoutes.map((routeLink, index) => (
                        <li key={index}>
                            <Link to={`/users/${userId}/${routeLink.route}`}>
                                {routeLink.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
            <Outlet />
        </>
    )
}

export default UsersDetailPage