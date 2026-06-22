import type { ReactNode } from 'react';
import styles from './styles/Controls.module.css';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ action, description, title }: EmptyStateProps) {
  return (
    <section className={styles['empty-state']}>
      <h2 className={styles['empty-state-title']}>{title}</h2>
      <p className={styles['empty-state-description']}>{description}</p>
      {action}
    </section>
  );
}
