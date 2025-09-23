// src/pages/Favorites/Favorite.tsx
import { Link } from "react-router-dom";
import { useFavoritesStore } from "../../store/store";

function Favorite() {
  const { photos, posts, removePhoto, removePost } = useFavoritesStore();

  return (
    <div>
      <h1>Favorites</h1>

      <h2>Photos</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {photos.map((photo) => (
          <div key={photo.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
            <img src={photo.thumbnailUrl} alt={photo.title} />
            <p>{photo.title}</p>
            <Link to={`/users/${photo.userId}/albums/${photo.albumId}`}>
              Go to Album
            </Link>
            <button onClick={() => removePhoto(photo.id)}>Remove</button>
          </div>
        ))}
      </div>

      <h2>Posts</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/users/${post.userId}/posts/${post.id}`}>{post.title}</Link>
            <button onClick={() => removePost(post.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Favorite;
