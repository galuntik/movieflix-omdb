import { useLocation, useNavigate } from 'react-router-dom';
import { MovieGrid } from '@/components/movies/MovieGrid';
import { Pagination } from '@/components/movies/Pagination';
import { SearchForm } from '@/components/movies/SearchForm';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { Loader } from '@/components/ui/Loader';
import controlStyles from '@/components/ui/styles/Controls.module.css';
import { getApiErrorMessage } from '@/helpers/apiError';
import { getTotalPages } from '@/helpers/movie';
import { hasActiveSearch } from '@/helpers/search';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectIsAuthenticated } from '@/store/modules/auth/authSelectors';
import { selectFilteredCustomMovies } from '@/store/modules/customMovies/customMoviesSelectors';
import { selectFavoriteIds } from '@/store/modules/favorites/favoritesSelectors';
import { toggleFavorite } from '@/store/modules/favorites/favoritesSlice';
import { useSearchMoviesQuery } from '@/store/modules/movies/moviesApi';
import { selectSearchFilters } from '@/store/modules/search/searchSelectors';
import { resetFilters, setPage, setQuery, setType, setYear } from '@/store/modules/search/searchSlice';
import type { MovieSearchItem } from '@/types/movie';
import pageStyles from './styles/Pages.module.css';

export function SearchPage() {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const filters = useAppSelector(selectSearchFilters);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const favoriteIds = useAppSelector(selectFavoriteIds);
  const customMovies = useAppSelector(selectFilteredCustomMovies(filters));
  const hasQuery = hasActiveSearch(filters);
  const { data, error, isFetching, isLoading } = useSearchMoviesQuery(filters, {
    skip: !hasQuery
  });
  const totalPages = getTotalPages(data?.totalResults);

  function handleToggleFavorite(movie: MovieSearchItem) {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location } });
      return;
    }

    dispatch(toggleFavorite(movie));
  }

  return (
    <div className={pageStyles['page-stack']}>
      <section className={pageStyles['page-heading']}>
        <p className={pageStyles.eyebrow}>MovieFlix original search</p>
        <h1 className={pageStyles['page-title']}>Unlimited movies, series, episodes and games.</h1>
      </section>
      <SearchForm
        filters={filters}
        onQueryChange={(value) => dispatch(setQuery(value))}
        onYearChange={(value) => dispatch(setYear(value))}
        onTypeChange={(value) => dispatch(setType(value))}
        onReset={() => dispatch(resetFilters())}
      />
      {!hasQuery && (
        <EmptyState
          title="Start with a title"
          description="Type at least one movie title to request data from OMDb."
        />
      )}
      {(isLoading || isFetching) && <Loader />}
      {error && (
        <ErrorMessage
          message={getApiErrorMessage(error, 'OMDb request failed. Check API key and filters.')}
        />
      )}
      {customMovies.length > 0 && (
        <>
          <div className={`${controlStyles['results-summary']} ${controlStyles['local-summary']}`}>
            <strong>{customMovies.length}</strong> local movie{customMovies.length > 1 ? 's' : ''} from your studio
          </div>
          <MovieGrid movies={customMovies} favoriteIds={favoriteIds} onToggleFavorite={handleToggleFavorite} />
        </>
      )}
      {data?.Search && (
        <>
          <div className={controlStyles['results-summary']}>
            <strong>{data.totalResults}</strong> results found
          </div>
          <MovieGrid
            movies={data.Search}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
          />
          <Pagination currentPage={filters.page} totalPages={totalPages} onPageChange={(page) => dispatch(setPage(page))} />
        </>
      )}
      {!isLoading && !data && !error && hasQuery && (
        <EmptyState
          title="No data yet"
          description="Search results will appear here after the API response."
          action={<Button onClick={() => dispatch(setQuery('matrix'))}>Load Matrix</Button>}
        />
      )}
    </div>
  );
}
