import { hasActiveSearch, normalizeYear } from './search';

describe('search helpers', () => {
  it('detects a non-empty query', () => {
    expect(hasActiveSearch({ query: ' matrix ', year: '', type: '', page: 1 })).toBe(true);
    expect(hasActiveSearch({ query: ' ', year: '', type: '', page: 1 })).toBe(false);
  });

  it('normalizes year input', () => {
    expect(normalizeYear('19a99!!!')).toBe('1999');
  });
});
