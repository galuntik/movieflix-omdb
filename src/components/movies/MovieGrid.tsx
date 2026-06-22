import type { MovieSearchItem } from '@/types/movie';
import { MovieCard } from './MovieCard';
import styles from './styles/Movies.module.css';

interface MovieGridProps {
  favoriteIds: string[];
  movies: MovieSearchItem[];
  onToggleFavorite: (movie: MovieSearchItem) => void;
}

export function MovieGrid({ favoriteIds, movies, onToggleFavorite }: MovieGridProps) {
  return (
    <section className={styles['movie-grid']} aria-label="Movie results">
      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          isFavorite={favoriteIds.includes(movie.imdbID)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  );
}
