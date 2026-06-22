import type { FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import controlStyles from '@/components/ui/styles/Controls.module.css';
import type { AuthCredentials } from '@/types/auth';
import styles from './styles/Auth.module.css';

interface LoginFormProps {
  credentials: AuthCredentials;
  error: string | null;
  mode: 'login' | 'register';
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: () => void;
  onModeChange: (mode: 'login' | 'register') => void;
}

export function LoginForm({
  credentials,
  error,
  mode,
  onEmailChange,
  onModeChange,
  onPasswordChange,
  onSubmit
}: LoginFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form className={styles['login-form']} onSubmit={handleSubmit}>
      <div className={styles['auth-tabs']} aria-label="Authorization mode">
        <button
          type="button"
          className={`${styles['auth-tab']} ${mode === 'login' ? styles.active : ''}`}
          onClick={() => onModeChange('login')}
        >
          Sign in
        </button>
        <button
          type="button"
          className={`${styles['auth-tab']} ${mode === 'register' ? styles.active : ''}`}
          onClick={() => onModeChange('register')}
        >
          Register
        </button>
      </div>
      <label className={controlStyles.field}>
        <span className={controlStyles['field-label']}>Email</span>
        <input
          className={`${controlStyles.control} ${controlStyles['text-control']}`}
          type="email"
          autoComplete="email"
          value={credentials.email}
          placeholder="student@movieflix.com"
          onChange={(event) => onEmailChange(event.target.value)}
        />
      </label>
      <label className={controlStyles.field}>
        <span className={controlStyles['field-label']}>Password</span>
        <input
          className={`${controlStyles.control} ${controlStyles['text-control']}`}
          type="password"
          autoComplete="current-password"
          value={credentials.password}
          placeholder="At least 4 characters"
          onChange={(event) => onPasswordChange(event.target.value)}
        />
      </label>
      {error && <ErrorMessage message={error} />}
      <Button className={styles['auth-submit']} type="submit">
        {mode === 'login' ? 'Sign In' : 'Create Account'}
      </Button>
      <p className={styles['login-hint']}>
        Test account: <strong>test@gmail.com</strong> / <strong>1111</strong>. You can also register a new account.
      </p>
    </form>
  );
}
