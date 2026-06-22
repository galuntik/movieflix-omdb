import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CustomMovieForm } from '@/components/movies/CustomMovieForm';
import { createCustomMovie, validateCustomMovie } from '@/helpers/customMovie';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectAuthUser } from '@/store/modules/auth/authSelectors';
import { addCustomMovie } from '@/store/modules/customMovies/customMoviesSlice';
import type { CustomMovieDraft } from '@/types/movie';
import pageStyles from './styles/Pages.module.css';

const initialDraft: CustomMovieDraft = {
  title: '',
  year: '',
  type: 'movie',
  poster: '',
  plot: ''
};

export function CreateMoviePage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector(selectAuthUser);
  const [draft, setDraft] = useState<CustomMovieDraft>(initialDraft);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit() {
    const validationError = validateCustomMovie(draft);

    if (validationError) {
      setError(validationError);
      return;
    }

    dispatch(addCustomMovie(createCustomMovie(draft, user?.id ?? 'local-user')));
    navigate('/');
  }

  return (
    <div className={pageStyles['page-stack']}>
      <section className={`${pageStyles['page-heading']} ${pageStyles['compact-heading']}`}>
        <div>
          <p className={pageStyles.eyebrow}>Local studio</p>
          <h1 className={pageStyles['page-title']}>Create your movie</h1>
        </div>
      </section>
      <CustomMovieForm draft={draft} error={error} onChange={setDraft} onSubmit={handleSubmit} />
    </div>
  );
}
