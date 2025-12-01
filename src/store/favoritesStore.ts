import { create } from "zustand";

type Photo = {
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
};

type FavoritesState = {
  favorites: Photo[];
  addPhoto: (photo: Photo) => void;
  removePhoto: (photoId: number) => void;
  isFavorite: (photoId: number) => boolean;
};

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: [],
  addPhoto: (photo) =>
    set((state) => ({
      favorites: [...state.favorites, photo],
    })),
  removePhoto: (photoId) =>
    set((state) => ({
      favorites: state.favorites.filter((p) => p.id !== photoId),
    })),
  isFavorite: (photoId) => {
    return get().favorites.some((p) => p.id === photoId);
  },
}));
