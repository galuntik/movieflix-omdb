import { Heart } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { getPosterUrl } from '@/helpers/movie';
import type { MovieDetails as MovieDetailsType, MovieSearchItem } from '@/types/movie';
import styles from './styles/Movies.module.css';

interface MovieDetailsProps {
  movie: MovieDetailsType;
  isFavorite: boolean;
  onToggleFavorite: (movie: MovieSearchItem) => void;
}

export function MovieDetails({ isFavorite, movie, onToggleFavorite }: MovieDetailsProps) {
  const [isAnimatingFavorite, setIsAnimatingFavorite] = useState(false);
  const wasFavorite = useRef(isFavorite);
  const favoriteMovie: MovieSearchItem = {
    imdbID: movie.imdbID,
    Poster: movie.Poster,
    Title: movie.Title,
    Type: movie.Type,
    Year: movie.Year
  };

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
    <article className={`${styles.details} ${isAnimatingFavorite ? styles['favorite-pop'] : ''}`}>
      <img className={styles['details-poster']} src={getPosterUrl(movie.Poster)} alt={`${movie.Title} poster`} />
      <div className={styles['details-content']}>
        <p className={styles['movie-meta']}>
          {movie.Year} · {movie.Type} · {movie.Runtime}
        </p>
        <h1 className={styles['details-title']}>{movie.Title}</h1>
        <p className={styles.plot}>{movie.Plot}</p>
        <Button
          type="button"
          className={isAnimatingFavorite ? styles['favorite-button-pop'] : ''}
          onClick={() => onToggleFavorite(favoriteMovie)}
        >
          <Heart className={styles['favorite-icon']} aria-hidden="true" size={18} fill={isFavorite ? 'currentColor' : 'none'} />
          {isFavorite ? 'In favorites' : 'Add to favorites'}
        </Button>
        <dl className={styles['details-list']}>
          <div className={styles['details-item']}>
            <dt className={styles['details-term']}>Director</dt>
            <dd className={styles['details-description']}>{movie.Director}</dd>
          </div>
          <div className={styles['details-item']}>
            <dt className={styles['details-term']}>Actors</dt>
            <dd className={styles['details-description']}>{movie.Actors}</dd>
          </div>
          <div className={styles['details-item']}>
            <dt className={styles['details-term']}>Genre</dt>
            <dd className={styles['details-description']}>{movie.Genre}</dd>
          </div>
          <div className={styles['details-item']}>
            <dt className={styles['details-term']}>IMDb</dt>
            <dd className={styles['details-description']}>{movie.imdbRating}</dd>
          </div>
          <div className={styles['details-item']}>
            <dt className={styles['details-term']}>Awards</dt>
            <dd className={styles['details-description']}>{movie.Awards}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
