import type { RootState } from '@/store';

export const selectSearchFilters = (state: RootState) => state.search;
