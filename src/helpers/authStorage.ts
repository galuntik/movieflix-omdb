import type { AuthSession, User } from '@/types/auth';

const TOKEN_KEY = 'movieflix_token';
const USER_KEY = 'movieflix_user';

function canUseStorage(): boolean {
  return typeof window !== 'undefined' && Boolean(window.localStorage);
}

export function createTemporaryToken(): string {
  return `temp-${crypto.randomUUID()}`;
}

export function ensureAuthToken(): string {
  if (!canUseStorage()) {
    return createTemporaryToken();
  }

  const storedToken = window.localStorage.getItem(TOKEN_KEY);

  if (storedToken) {
    return storedToken;
  }

  const token = createTemporaryToken();
  window.localStorage.setItem(TOKEN_KEY, token);
  return token;
}

export function saveAuthSession(session: AuthSession): void {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(TOKEN_KEY, session.token);
  window.localStorage.setItem(USER_KEY, JSON.stringify(session.user));
}

export function loadAuthSession(): AuthSession | null {
  if (!canUseStorage()) {
    return null;
  }

  const token = window.localStorage.getItem(TOKEN_KEY);
  const rawUser = window.localStorage.getItem(USER_KEY);

  if (!token || !rawUser) {
    return null;
  }

  try {
    const user = JSON.parse(rawUser) as User;
    return { token, user };
  } catch {
    window.localStorage.removeItem(USER_KEY);
    return null;
  }
}

export function clearAuthSession(): void {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
}
