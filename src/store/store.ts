// src/store.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface PhotoFavorite {
  userId: number;
  albumId: number;
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

interface PostFavorite {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface FavoritesState {
  photos: PhotoFavorite[];
  posts: PostFavorite[];
  addPhoto: (photo: PhotoFavorite) => void;
  removePhoto: (id: number) => void;
  addPost: (post: PostFavorite) => void;
  removePost: (id: number) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      photos: [],
      posts: [],
      addPhoto: (photo) => {
        const exists = get().photos.find((p) => p.id === photo.id);
        if (!exists) set({ photos: [...get().photos, photo] });
      },
      removePhoto: (id) =>
        set({ photos: get().photos.filter((p) => p.id !== id) }),

      addPost: (post) => {
        const exists = get().posts.find((p) => p.id === post.id);
        if (!exists) set({ posts: [...get().posts, post] });
      },
      removePost: (id) =>
        set({ posts: get().posts.filter((p) => p.id !== id) }),
    }),
    { name: "favorites-storage" } // localStorage key
  )
);
