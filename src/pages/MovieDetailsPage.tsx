import { ArrowLeft } from 'lucide-react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { MovieDetails } from '@/components/movies/MovieDetails';
import movieStyles from '@/components/movies/styles/Movies.module.css';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { Loader } from '@/components/ui/Loader';
import { getApiErrorMessage } from '@/helpers/apiError';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectIsAuthenticated } from '@/store/modules/auth/authSelectors';
import { selectIsFavorite } from '@/store/modules/favorites/favoritesSelectors';
import { toggleFavorite } from '@/store/modules/favorites/favoritesSlice';
import { useGetMovieByIdQuery } from '@/store/modules/movies/moviesApi';
import type { MovieSearchItem } from '@/types/movie';
import pageStyles from './styles/Pages.module.css';

export function MovieDetailsPage() {
  const { id = '' } = useParams();
  const dispatch = useAppDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isFavorite = useAppSelector(selectIsFavorite(id));
  const { data, error, isLoading } = useGetMovieByIdQuery(id, { skip: !id });

  function handleToggleFavorite(movie: MovieSearchItem) {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location } });
      return;
    }

    dispatch(toggleFavorite(movie));
  }

  return (
    <div className={pageStyles['page-stack']}>
      <Link className={movieStyles['back-link']} to="/">
        <ArrowLeft aria-hidden="true" size={18} />
        Back to search
      </Link>
      {isLoading && <Loader label="Loading movie details" />}
      {error && (
        <ErrorMessage message={getApiErrorMessage(error, 'Could not load movie details.')} />
      )}
      {!id && <EmptyState title="Movie id is missing" description="Open a movie from the search page." />}
      {data && (
        <MovieDetails
          movie={data}
          isFavorite={isFavorite}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
    </div>
  );
}
