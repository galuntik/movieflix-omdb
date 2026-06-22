import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import type { MovieSearchItem } from '@/types/movie';
import { MovieCard } from './MovieCard';

const movie: MovieSearchItem = {
  imdbID: 'tt0133093',
  Title: 'The Matrix',
  Year: '1999',
  Type: 'movie',
  Poster: 'N/A'
};

describe('MovieCard', () => {
  it('renders movie data and calls favorite handler', async () => {
    const user = userEvent.setup();
    const onToggleFavorite = vi.fn();

    render(
      <MemoryRouter>
        <MovieCard movie={movie} isFavorite={false} onToggleFavorite={onToggleFavorite} />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'The Matrix' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Add The Matrix to favorites' }));
    expect(onToggleFavorite).toHaveBeenCalledWith(movie);
  });
});
