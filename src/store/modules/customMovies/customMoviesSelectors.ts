import type { RootState } from '@/store';
import type { SearchFilters } from '@/types/movie';

export const selectCustomMovies = (state: RootState) => state.customMovies.items;

export const selectFilteredCustomMovies = (filters: SearchFilters) => (state: RootState) => {
  const query = filters.query.trim().toLowerCase();

  return state.customMovies.items.filter((movie) => {
    const matchesQuery = !query || movie.Title.toLowerCase().includes(query);
    const matchesYear = !filters.year || movie.Year === filters.year;
    const matchesType = !filters.type || movie.Type === filters.type;

    return matchesQuery && matchesYear && matchesType;
  });
};
