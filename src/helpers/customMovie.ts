import type { CustomMovie, CustomMovieDraft } from '@/types/movie';

export function createCustomMovie(draft: CustomMovieDraft, userId: string): CustomMovie {
  const now = new Date().toISOString();

  return {
    imdbID: `local-${crypto.randomUUID()}`,
    Title: draft.title.trim(),
    Year: draft.year,
    Type: draft.type,
    Poster: draft.poster.trim() || 'N/A',
    Plot: draft.plot.trim(),
    createdAt: now,
    createdBy: userId,
    isCustom: true
  };
}

export function validateCustomMovie(draft: CustomMovieDraft): string | null {
  if (!draft.title.trim()) {
    return 'Title is required.';
  }

  if (!/^\d{4}$/.test(draft.year)) {
    return 'Year must contain 4 digits.';
  }

  if (!draft.plot.trim()) {
    return 'Plot is required.';
  }

  return null;
}
