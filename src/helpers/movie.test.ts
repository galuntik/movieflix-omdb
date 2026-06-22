import { getPosterUrl, getTotalPages } from './movie';

describe('movie helpers', () => {
  it('returns placeholder when poster is unavailable', () => {
    expect(getPosterUrl('N/A')).toContain('placehold.co');
  });

  it('calculates OMDb pages with ten results per page', () => {
    expect(getTotalPages('21')).toBe(3);
    expect(getTotalPages('0')).toBe(1);
  });
});
