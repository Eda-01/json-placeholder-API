// src/pages/Users/AlbumDetail.tsx
import { useLoaderData, type LoaderFunctionArgs, Link } from "react-router-dom";
import { useFavoritesStore } from "../../store/store";

export const albumDetailLoader = async ({ params }: LoaderFunctionArgs) => {
  const albumRes = await fetch(
    `https://jsonplaceholder.typicode.com/albums/${params.albumId}`
  );
  const album = await albumRes.json();

  const photosRes = await fetch(
    `https://jsonplaceholder.typicode.com/albums/${params.albumId}/photos`
  );
  const photos = await photosRes.json();

  const userRes = await fetch(
    `https://jsonplaceholder.typicode.com/users/${album.userId}`
  );
  const user = await userRes.json();

  return { album, photos, user };
};

function AlbumDetail() {
  const { album, photos, user } = useLoaderData() as any;
  const { photos: favPhotos, addPhoto, removePhoto } = useFavoritesStore();

  return (
    <div>
      <h2>{album.title}</h2>
      <p>
        By: <Link to={`/users/${user.id}`}>{user.username}</Link>
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {photos.map((photo: any) => {
          const isFavorite = favPhotos.some((p) => p.id === photo.id);
          return (
            <div key={photo.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
              <img src={photo.thumbnailUrl} alt={photo.title} />
              <p>{photo.title}</p>
              <button
                onClick={() =>
                  isFavorite ? removePhoto(photo.id) : addPhoto(photo)
                }
              >
                {isFavorite ? "💖" : "🤍"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AlbumDetail;
