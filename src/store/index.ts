import { configureStore } from '@reduxjs/toolkit';
import { authListenerMiddleware } from '@/store/modules/auth/authListeners';
import { authReducer } from '@/store/modules/auth/authSlice';
import { customMoviesReducer } from '@/store/modules/customMovies/customMoviesSlice';
import { favoritesReducer } from '@/store/modules/favorites/favoritesSlice';
import { moviesApi } from '@/store/modules/movies/moviesApi';
import { searchReducer } from '@/store/modules/search/searchSlice';

export const store = configureStore({
  reducer: {
    [moviesApi.reducerPath]: moviesApi.reducer,
    auth: authReducer,
    customMovies: customMoviesReducer,
    favorites: favoritesReducer,
    search: searchReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(authListenerMiddleware.middleware).concat(moviesApi.middleware)
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppThunk<ReturnType = void> = (dispatch: AppDispatch, getState: () => RootState) => ReturnType;
