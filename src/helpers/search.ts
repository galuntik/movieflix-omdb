import type { SearchFilters } from '@/types/movie';

export function hasActiveSearch(filters: SearchFilters): boolean {
  return filters.query.trim().length > 0;
}

export function normalizeYear(year: string): string {
  return year.replace(/\D/g, '').slice(0, 4);
}
