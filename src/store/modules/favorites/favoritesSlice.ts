import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { MovieSearchItem } from '@/types/movie';

interface FavoritesState {
  items: MovieSearchItem[];
}

const initialState: FavoritesState = {
  items: []
};

export const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<MovieSearchItem>) {
      const exists = state.items.some((movie) => movie.imdbID === action.payload.imdbID);

      return {
        items: exists
          ? state.items.filter((movie) => movie.imdbID !== action.payload.imdbID)
          : [action.payload, ...state.items]
      };
    },
    clearFavorites() {
      return initialState;
    }
  }
});

export const { clearFavorites, toggleFavorite } = favoritesSlice.actions;
export const favoritesReducer = favoritesSlice.reducer;
