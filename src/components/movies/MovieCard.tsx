import { Heart, Info } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { formatMovieMeta, getPosterUrl } from '@/helpers/movie';
import type { MovieSearchItem } from '@/types/movie';
import styles from './styles/Movies.module.css';

interface MovieCardProps {
  movie: MovieSearchItem;
  isFavorite: boolean;
  onToggleFavorite: (movie: MovieSearchItem) => void;
}

export function MovieCard({ isFavorite, movie, onToggleFavorite }: MovieCardProps) {
  const [isAnimatingFavorite, setIsAnimatingFavorite] = useState(false);
  const wasFavorite = useRef(isFavorite);

  useEffect(() => {
    if (!wasFavorite.current && isFavorite) {
      setIsAnimatingFavorite(true);
      const timeoutId = window.setTimeout(() => setIsAnimatingFavorite(false), 760);
      wasFavorite.current = isFavorite;

      return () => window.clearTimeout(timeoutId);
    }

    wasFavorite.current = isFavorite;
  }, [isFavorite]);

  return (
    <article
      className={`${styles['movie-card']} ${isFavorite ? styles['is-favorite'] : ''} ${
        isAnimatingFavorite ? styles['favorite-pop'] : ''
      }`}
    >
      <Link className={styles['poster-link']} to={`/movies/${movie.imdbID}`} aria-label={`Open ${movie.Title}`}>
        <img className={styles['poster-image']} src={getPosterUrl(movie.Poster)} alt={`${movie.Title} poster`} loading="lazy" />
        <span className={styles['poster-scrim']} aria-hidden="true" />
        {isFavorite && <span className={styles['favorite-badge']}>Saved</span>}
      </Link>
      <div className={styles['movie-card-actions']}>
        <Link className={`${styles['details-link']} ${styles['card-details-link']}`} to={`/movies/${movie.imdbID}`}>
          <Info aria-hidden="true" size={15} />
          Details
        </Link>
        <Button
          type="button"
          className={`${styles['favorite-action']} ${isAnimatingFavorite ? styles['favorite-button-pop'] : ''}`}
          variant={isFavorite ? 'primary' : 'ghost'}
          aria-label={isFavorite ? `Remove ${movie.Title} from favorites` : `Add ${movie.Title} to favorites`}
          onClick={() => onToggleFavorite(movie)}
        >
          <Heart className={styles['favorite-icon']} aria-hidden="true" size={17} fill={isFavorite ? 'currentColor' : 'none'} />
        </Button>
      </div>
      <div className={styles['movie-card-body']}>
        <p className={styles['movie-meta']}>{formatMovieMeta(movie)}</p>
        <h2 className={styles['movie-title']}>{movie.Title}</h2>
      </div>
    </article>
  );
}
