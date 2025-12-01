import { Link } from "react-router-dom";
import { useFavoritesStore } from "../../store/store";

const Favorite = () => {
  const photos = useFavoritesStore((state) => state.photos);
  const posts = useFavoritesStore((state) => state.posts);
  const removePhoto = useFavoritesStore((state) => state.removePhoto);
  const removePost = useFavoritesStore((state) => state.removePost);

  if (photos.length === 0 && posts.length === 0) {
    return <p className="m-3">Henüz favori eklenmedi.</p>;
  }

  return (
    <div className="container mt-3">
      <h2>Favorilerim</h2>
      <div className="row">
        {/* FAVORİ FOTOĞRAFLAR */}
        {photos.map((photo) => (
          <div className="col-md-3 mb-3" key={`photo-${photo.id}`}>
            <div className="card">
              <Link to={`/users/${photo.userId}/albums/${photo.albumId}`}>
                <img
                  src={photo.thumbnailUrl}
                  alt={photo.title}
                  className="card-img-top"
                />
              </Link>
              <div className="card-body">
                <p className="card-text">{photo.title}</p>
                <button
                  className="btn btn-danger"
                  onClick={() => removePhoto(photo.id)}
                >
                  Foto Favoriden Çıkar ❌
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* FAVORİ POSTLAR */}
        {posts.map((post) => (
          <div className="col-md-6 mb-3" key={`post-${post.id}`}>
            <div className="card">
              <div className="card-body">
                <h5>{post.title}</h5>
                <p>{post.body}</p>
                <button
                  className="btn btn-danger"
                  onClick={() => removePost(post.id)}
                >
                  Post Favoriden Çıkar ❌
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorite;
