import type { RootState } from '@/store';

export const selectFavorites = (state: RootState) => state.favorites.items;
export const selectFavoriteIds = (state: RootState) => state.favorites.items.map((movie) => movie.imdbID);
export const selectIsFavorite = (id: string) => (state: RootState) =>
  state.favorites.items.some((movie) => movie.imdbID === id);
