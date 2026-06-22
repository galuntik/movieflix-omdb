import { Film } from 'lucide-react';
import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { LoginForm } from '@/components/auth/LoginForm';
import authStyles from '@/components/auth/styles/Auth.module.css';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectAuthError, selectIsAuthenticated } from '@/store/modules/auth/authSelectors';
import { loginWithCredentials, registerWithCredentials } from '@/store/modules/auth/authThunks';
import type { AuthCredentials } from '@/types/auth';
import pageStyles from './styles/Pages.module.css';

interface LocationState {
  from?: {
    pathname?: string;
  };
}

export function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const authError = useAppSelector(selectAuthError);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [credentials, setCredentials] = useState<AuthCredentials>({
    email: '',
    password: ''
  });
  const state = location.state as LocationState | null;
  const redirectTo = state?.from?.pathname ?? '/';

  function handleSubmit() {
    const isSuccess =
      mode === 'login'
        ? dispatch(loginWithCredentials(credentials))
        : dispatch(registerWithCredentials(credentials));

    if (isSuccess) {
      navigate(redirectTo, { replace: true });
    }
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className={authStyles['auth-page']}>
      <section className={authStyles['auth-card']}>
        <div className={authStyles['auth-brand']}>
          <Film aria-hidden="true" />
          <span>MovieFlix</span>
        </div>
        <div className={authStyles['auth-copy']}>
          <p className={pageStyles.eyebrow}>Member access</p>
          <h1 className={authStyles['auth-title']}>
            {mode === 'login' ? 'Sign in to save favorites.' : 'Create your MovieFlix profile.'}
          </h1>
        </div>
        <LoginForm
          credentials={credentials}
          error={authError}
          mode={mode}
          onEmailChange={(email) => setCredentials((current) => ({ ...current, email }))}
          onModeChange={setMode}
          onPasswordChange={(password) => setCredentials((current) => ({ ...current, password }))}
          onSubmit={handleSubmit}
        />
      </section>
    </main>
  );
}
