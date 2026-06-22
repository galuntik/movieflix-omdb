import styles from './styles/Controls.module.css';

interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className={styles['error-message']} role="alert">
      {message}
    </div>
  );
}
