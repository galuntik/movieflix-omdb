import type { FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import controlStyles from '@/components/ui/styles/Controls.module.css';
import type { CustomMovieDraft, MovieType } from '@/types/movie';
import styles from './styles/Movies.module.css';

interface CustomMovieFormProps {
  draft: CustomMovieDraft;
  error: string | null;
  onChange: (draft: CustomMovieDraft) => void;
  onSubmit: () => void;
}

const movieTypes: MovieType[] = ['movie', 'series', 'episode', 'game'];

export function CustomMovieForm({ draft, error, onChange, onSubmit }: CustomMovieFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form className={styles['custom-movie-form']} onSubmit={handleSubmit}>
      <label className={controlStyles.field}>
        <span className={controlStyles['field-label']}>Title</span>
        <input
          className={`${controlStyles.control} ${controlStyles['text-control']}`}
          value={draft.title}
          placeholder="My director's cut"
          onChange={(event) => onChange({ ...draft, title: event.target.value })}
        />
      </label>
      <label className={controlStyles.field}>
        <span className={controlStyles['field-label']}>Year</span>
        <input
          className={`${controlStyles.control} ${controlStyles['text-control']}`}
          inputMode="numeric"
          maxLength={4}
          value={draft.year}
          placeholder="2026"
          onChange={(event) => onChange({ ...draft, year: event.target.value.replace(/\D/g, '').slice(0, 4) })}
        />
      </label>
      <label className={controlStyles.field}>
        <span className={controlStyles['field-label']}>Type</span>
        <select
          className={`${controlStyles.control} ${controlStyles['text-control']}`}
          value={draft.type}
          onChange={(event) => onChange({ ...draft, type: event.target.value as MovieType })}
        >
          {movieTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>
      <label className={controlStyles.field}>
        <span className={controlStyles['field-label']}>Poster URL</span>
        <input
          className={`${controlStyles.control} ${controlStyles['text-control']}`}
          value={draft.poster}
          placeholder="https://..."
          onChange={(event) => onChange({ ...draft, poster: event.target.value })}
        />
      </label>
      <label className={`${controlStyles.field} ${styles['field-wide']}`}>
        <span className={controlStyles['field-label']}>Plot</span>
        <textarea
          className={`${controlStyles.control} ${controlStyles['textarea-control']}`}
          value={draft.plot}
          placeholder="Short description for your local movie"
          onChange={(event) => onChange({ ...draft, plot: event.target.value })}
        />
      </label>
      {error && <ErrorMessage message={error} />}
      <Button className={styles['form-submit']} type="submit">
        Create movie
      </Button>
    </form>
  );
}
