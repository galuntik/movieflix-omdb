import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import styles from './styles/Movies.module.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, onPageChange, totalPages }: PaginationProps) {
  const canGoBack = currentPage > 1;
  const canGoForward = currentPage < totalPages;

  return (
    <nav className={styles.pagination} aria-label="Search results pages">
      <Button
        type="button"
        variant="secondary"
        disabled={!canGoBack}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ChevronLeft aria-hidden="true" size={18} />
        Prev
      </Button>
      <span>
        Page {currentPage} of {totalPages}
      </span>
      <Button
        type="button"
        variant="secondary"
        disabled={!canGoForward}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
        <ChevronRight aria-hidden="true" size={18} />
      </Button>
    </nav>
  );
}
