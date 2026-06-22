import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { CustomMovie } from '@/types/movie';

interface CustomMoviesState {
  items: CustomMovie[];
}

const initialState: CustomMoviesState = {
  items: []
};

export const customMoviesSlice = createSlice({
  name: 'customMovies',
  initialState,
  reducers: {
    addCustomMovie(state, action: PayloadAction<CustomMovie>) {
      return {
        items: [action.payload, ...state.items]
      };
    },
    removeCustomMovie(state, action: PayloadAction<string>) {
      return {
        items: state.items.filter((movie) => movie.imdbID !== action.payload)
      };
    }
  }
});

export const { addCustomMovie, removeCustomMovie } = customMoviesSlice.actions;
export const customMoviesReducer = customMoviesSlice.reducer;
