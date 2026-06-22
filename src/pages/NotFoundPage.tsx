import { Link } from 'react-router-dom';
import movieStyles from '@/components/movies/styles/Movies.module.css';
import { EmptyState } from '@/components/ui/EmptyState';

export function NotFoundPage() {
  return (
    <EmptyState
      title="Page not found"
      description="This route does not exist in the app."
      action={<Link className={movieStyles['details-link']} to="/">Return to search</Link>}
    />
  );
}
