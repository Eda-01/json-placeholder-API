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
      addPhoto: (photo) =>
        set((state) => ({ photos: [...state.photos, photo] })),
      removePhoto: (photoId) =>
        set((state) => ({
          photos: state.photos.filter((p) => p.id !== photoId),
        })),
      isPhotoFavorite: (photoId) =>
        get().photos.some((p) => p.id === photoId),

      // ---- POSTS ----
      addPost: (post) =>
        set((state) => ({ posts: [...state.posts, post] })),
      removePost: (postId) =>
        set((state) => ({
          posts: state.posts.filter((p) => p.id !== postId),
        })),
      isPostFavorite: (postId) =>
        get().posts.some((p) => p.id === postId),
    }),
    { name: "favorites" } // localStorage key
  )
);