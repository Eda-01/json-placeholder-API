// src/pages/Users/PostDetail.tsx
import { useLoaderData, type LoaderFunctionArgs, Link } from "react-router-dom";
import type { UserPostTypes } from "../../types/types";
import { useFavoritesStore } from "../../store/store";

export const postDetailLoader = async ({ params }: LoaderFunctionArgs) => {
  const postRes = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${params.postId}`
  );
  const post = await postRes.json();

  const commentsRes = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${params.postId}/comments`
  );
  const comments = await commentsRes.json();

  const userRes = await fetch(
    `https://jsonplaceholder.typicode.com/users/${post.userId}`
  );
  const user = await userRes.json();

  return { post, comments, user };
};

function PostDetail() {
  const { post, comments, user } = useLoaderData() as {
    post: UserPostTypes;
    comments: any[];
    user: any;
  };

  const { addPost, removePost, posts } = useFavoritesStore();
  const isFavorite = posts.some((p) => p.id === post.id);

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <p>
        By: <Link to={`/users/${user.id}`}>{user.username}</Link>
      </p>
      <button
        onClick={() =>
          isFavorite ? removePost(post.id) : addPost(post)
        }
      >
        {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
      </button>

      <h3>Comments</h3>
      <ul>
        {comments.map((c) => (
          <li key={c.id}>
            <strong>{c.name}</strong>: {c.body}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PostDetail;
