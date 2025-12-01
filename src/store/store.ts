import { create } from "zustand";
import { persist } from "zustand/middleware";

// ---- TYPES ----
interface Photo {
  userId: number;
  albumId: number;
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

// ---- STORE ----
interface FavoritesStore {
  photos: Photo[];
  posts: Post[];

  // Photos
  addPhoto: (photo: Photo) => void;
  removePhoto: (photoId: number) => void;
  isPhotoFavorite: (photoId: number) => boolean;

  // Posts
  addPost: (post: Post) => void;
  removePost: (postId: number) => void;
  isPostFavorite: (postId: number) => boolean;
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      photos: [],
      posts: [],

      // ---- PHOTOS ----
      addPhoto: (photo: Photo) =>
        set((state: FavoritesStore) => ({ photos: [...state.photos, photo] })),
      removePhoto: (photoId: number) =>
        set((state: FavoritesStore) => ({
          photos: state.photos.filter((p: Photo) => p.id !== photoId),
        })),
      isPhotoFavorite: (photoId: number) =>
        get().photos.some((p: Photo) => p.id === photoId),

      // ---- POSTS ----
      addPost: (post: Post) =>
        set((state: FavoritesStore) => ({ posts: [...state.posts, post] })),
      removePost: (postId: number) =>
        set((state: FavoritesStore) => ({
          posts: state.posts.filter((p: Post) => p.id !== postId),
        })),
      isPostFavorite: (postId: number) =>
        get().posts.some((p: Post) => p.id === postId),
    }),
    { name: "favorites" } // localStorage key
  )
);
