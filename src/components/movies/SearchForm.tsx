import { RotateCcw, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import controlStyles from '@/components/ui/styles/Controls.module.css';
import { normalizeYear } from '@/helpers/search';
import type { MovieType, SearchFilters } from '@/types/movie';
import styles from './styles/Movies.module.css';

interface SearchFormProps {
  filters: SearchFilters;
  onQueryChange: (value: string) => void;
  onYearChange: (value: string) => void;
  onTypeChange: (value: MovieType | '') => void;
  onReset: () => void;
}

const movieTypes: Array<{ label: string; value: MovieType | '' }> = [
  { label: 'All', value: '' },
  { label: 'Movies', value: 'movie' },
  { label: 'Series', value: 'series' },
  { label: 'Episodes', value: 'episode' },
  { label: 'Games', value: 'game' }
];

export function SearchForm({ filters, onQueryChange, onReset, onTypeChange, onYearChange }: SearchFormProps) {
  return (
    <section className={controlStyles['search-panel']} aria-label="Movie search controls">
      <label className={`${controlStyles.field} ${styles['field-search'] ?? ''}`.trim()}>
        <span className={controlStyles['field-label']}>Title</span>
        <div className={controlStyles['input-with-icon']}>
          <Search className={controlStyles['input-icon']} aria-hidden="true" size={18} />
          <input
            className={`${controlStyles.control} ${controlStyles['text-control']} ${controlStyles['with-icon-control']}`}
            type="search"
            value={filters.query}
            placeholder="Search OMDb by title"
            onChange={(event) => onQueryChange(event.target.value)}
          />
        </div>
      </label>
      <label className={controlStyles.field}>
        <span className={controlStyles['field-label']}>Year</span>
        <input
          className={`${controlStyles.control} ${controlStyles['text-control']}`}
          inputMode="numeric"
          maxLength={4}
          value={filters.year}
          placeholder="1999"
          onChange={(event) => onYearChange(normalizeYear(event.target.value))}
        />
      </label>
      <label className={controlStyles.field}>
        <span className={controlStyles['field-label']}>Type</span>
        <select
          className={`${controlStyles.control} ${controlStyles['text-control']}`}
          value={filters.type}
          onChange={(event) => onTypeChange(event.target.value as MovieType | '')}
        >
          {movieTypes.map((type) => (
            <option key={type.label} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </label>
      <Button type="button" variant="secondary" onClick={onReset}>
        <RotateCcw aria-hidden="true" size={17} />
        Reset
      </Button>
    </section>
  );
}
