import styles from './styles/Controls.module.css';

interface LoaderProps {
  label?: string;
}

export function Loader({ label = 'Loading movies' }: LoaderProps) {
  return (
    <div className={styles.loader} role="status">
      <span className={styles['loader-ring']} aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
