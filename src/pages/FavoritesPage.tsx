import { Link } from 'react-router-dom';
import { MovieGrid } from '@/components/movies/MovieGrid';
import movieStyles from '@/components/movies/styles/Movies.module.css';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectFavoriteIds, selectFavorites } from '@/store/modules/favorites/favoritesSelectors';
import { clearFavorites, toggleFavorite } from '@/store/modules/favorites/favoritesSlice';
import pageStyles from './styles/Pages.module.css';

export function FavoritesPage() {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(selectFavorites);
  const favoriteIds = useAppSelector(selectFavoriteIds);

  return (
    <div className={pageStyles['page-stack']}>
      <section className={`${pageStyles['page-heading']} ${pageStyles['compact-heading']}`}>
        <div>
          <p className={pageStyles.eyebrow}>Saved picks</p>
          <h1 className={pageStyles['page-title']}>Favorites</h1>
        </div>
        {favorites.length > 0 && (
          <Button type="button" variant="secondary" onClick={() => dispatch(clearFavorites())}>
            Clear all
          </Button>
        )}
      </section>
      {favorites.length === 0 ? (
        <EmptyState
          title="No favorites yet"
          description="Add a movie from search results or details page."
          action={<Link className={movieStyles['details-link']} to="/">Go to search</Link>}
        />
      ) : (
        <MovieGrid
          movies={favorites}
          favoriteIds={favoriteIds}
          onToggleFavorite={(movie) => dispatch(toggleFavorite(movie))}
        />
      )}
    </div>
  );
}
