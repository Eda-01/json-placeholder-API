// src/pages/Users/AlbumsDetail.tsx
import { useLoaderData, type LoaderFunctionArgs, useParams } from "react-router-dom";
import { useFavoritesStore } from "../../store/store";

// --- Loader ---
export const albumDetailLoader = async ({ params }: LoaderFunctionArgs) => {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/albums/${params.albumId}/photos`
  );
  if (!res.ok) throw new Error("Failed to fetch album photos");
  const photos = await res.json();
  return photos;
};

type Photo = {
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
};

// --- Component ---
export default function AlbumsDetail() {
  const photos = useLoaderData() as Photo[];
  const { userId, albumId } = useParams();
  const addPhoto = useFavoritesStore((state) => state.addPhoto);
  const removePhoto = useFavoritesStore((state) => state.removePhoto);
  const isPhotoFavorite = useFavoritesStore((state) => state.isPhotoFavorite);

  return (
    <div>
      <h2>Album Photos</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }}>
        {photos.map((photo) => {
          const fav = isPhotoFavorite(photo.id);
          return (
            <div key={photo.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
              <img src={photo.thumbnailUrl} alt={photo.title} />
              <p>{photo.title}</p>
              {fav ? (
                <button onClick={() => removePhoto(photo.id)}>Remove Favorite</button>
              ) : (
                <button onClick={() => addPhoto({
                  userId: Number(userId),
                  albumId: (photo as any).albumId ?? Number(albumId),
                  id: photo.id,
                  title: photo.title,
                  url: photo.url,
                  thumbnailUrl: photo.thumbnailUrl
                })}>Add Favorite</button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
