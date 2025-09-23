import { Link, useLoaderData, type LoaderFunctionArgs } from "react-router-dom";
import type { UserPostTypes } from "../../types/types";

export const userPostsLoader = async ({ params }: LoaderFunctionArgs) => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}/posts`);
    const posts = await response.json();
    return posts;
}



function UserPosts() {
    const posts = useLoaderData() as UserPostTypes[];
    return (
        <>
            <h2>Posts</h2>
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <Link to={`${post.id}`}>{post.title}</Link>

                    </li>
                ))
                }
            </ul>
        </>
    )
}

export default UserPosts