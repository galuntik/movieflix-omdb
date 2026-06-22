export interface User {
  id: string;
  email: string;
  name: string;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface RegisteredUser extends User {
  password: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  users: RegisteredUser[];
  error: string | null;
  isAuthenticated: boolean;
}

export interface AuthSession {
  user: User;
  token: string;
}
