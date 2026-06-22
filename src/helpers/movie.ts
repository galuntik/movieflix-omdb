import type { MovieSearchItem } from '@/types/movie';

export const PLACEHOLDER_POSTER =
  'https://placehold.co/600x900/172026/f5f0e8?text=No+Poster';

export function getPosterUrl(poster: string): string {
  return poster && poster !== 'N/A' ? poster : PLACEHOLDER_POSTER;
}

export function formatMovieMeta(movie: Pick<MovieSearchItem, 'Year' | 'Type'>): string {
  return `${movie.Year} · ${movie.Type}`;
}

export function getTotalPages(totalResults?: string): number {
  const total = Number(totalResults ?? 0);
  return Math.max(1, Math.ceil(total / 10));
}
