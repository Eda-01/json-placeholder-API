import { Link, useLoaderData, type LoaderFunctionArgs } from "react-router-dom";
import { useFavoritesStore } from "../../store/store";

export const postDetailLoader = async ({ params }: LoaderFunctionArgs) => {
  const postRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`);
  if (!postRes.ok) throw new Error("Post yüklenemedi");
  const post = await postRes.json();

  const [userRes, commentsRes] = await Promise.all([
    fetch(`https://jsonplaceholder.typicode.com/users/${post.userId}`),
    fetch(`https://jsonplaceholder.typicode.com/posts/${post.id}/comments`),
  ]);
  const user = await userRes.json();
  const comments = await commentsRes.json();
  return { post, user, comments };
};

function PostDetail() {
  const { post, user, comments } = useLoaderData() as any;
  const addPost = useFavoritesStore((state) => state.addPost);
  const removePost = useFavoritesStore((state) => state.removePost);
  const isPostFavorite = useFavoritesStore((state) => state.isPostFavorite);

  return (
    <div className="container mt-3">
      <h2>{post.title}</h2>
      <p>
        Gönderen: <Link to={`/users/${user.id}`}>{user.username}</Link>
      </p>
      <p>{post.body}</p>

      <button
        className="btn btn-outline-primary"
        onClick={() =>
          isPostFavorite(post.id)
            ? removePost(post.id)
            : addPost(post)
        }
      >
        {isPostFavorite(post.id)
          ? "⭐ Favorilerden Çıkar"
          : "☆ Favorilere Ekle"}
      </button>
      <hr />
      <h4>Yorumlar</h4>
      <ul>
        {comments.map((c: any) => (
          <li key={c.id}>
            <b>{c.name}</b> — {c.body}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PostDetail;
