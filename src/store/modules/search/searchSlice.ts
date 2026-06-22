import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { MovieType, SearchFilters } from '@/types/movie';

const initialState: SearchFilters = {
  query: 'matrix',
  year: '',
  type: '',
  page: 1
};

export const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      return { ...state, query: action.payload, page: 1 };
    },
    setYear(state, action: PayloadAction<string>) {
      return { ...state, year: action.payload, page: 1 };
    },
    setType(state, action: PayloadAction<MovieType | ''>) {
      return { ...state, type: action.payload, page: 1 };
    },
    setPage(state, action: PayloadAction<number>) {
      return { ...state, page: action.payload };
    },
    resetFilters(state) {
      return { ...state, year: '', type: '', page: 1 };
    }
  }
});

export const { resetFilters, setPage, setQuery, setType, setYear } = searchSlice.actions;
export const searchReducer = searchSlice.reducer;
