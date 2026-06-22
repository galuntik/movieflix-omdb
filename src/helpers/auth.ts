import type { AuthCredentials, RegisteredUser, User } from '@/types/auth';

export const MOCK_USER: RegisteredUser = {
  id: 'test@gmail.com',
  email: 'test@gmail.com',
  name: 'Test User',
  password: '1111'
};

export function validateCredentials(credentials: AuthCredentials): string | null {
  if (!credentials.email.trim()) {
    return 'Email is required.';
  }

  if (!credentials.email.includes('@')) {
    return 'Enter a valid email address.';
  }

  if (credentials.password.length < 4) {
    return 'Password must contain at least 4 characters.';
  }

  return null;
}

export function createUserFromEmail(email: string, password = ''): RegisteredUser {
  const normalizedEmail = email.trim().toLowerCase();
  const name = normalizedEmail
    .split('@')[0]
    .split(/[._-]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');

  return {
    id: normalizedEmail,
    email: normalizedEmail,
    name: name || 'MovieFlix User',
    password
  };
}

export function toPublicUser(user: RegisteredUser): User {
  return {
    id: user.id,
    email: user.email,
    name: user.name
  };
}
