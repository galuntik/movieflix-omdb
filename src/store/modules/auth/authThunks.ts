import { createUserFromEmail, toPublicUser, validateCredentials } from '@/helpers/auth';
import { ensureAuthToken } from '@/helpers/authStorage';
import type { AppThunk } from '@/store';
import type { AuthCredentials } from '@/types/auth';
import { loginFailed, loginSuccess, logout, registerUser } from './authSlice';

export function loginWithCredentials(credentials: AuthCredentials): AppThunk<boolean> {
  return (dispatch, getState) => {
    const validationError = validateCredentials(credentials);

    if (validationError) {
      dispatch(loginFailed(validationError));
      return false;
    }

    const email = credentials.email.trim().toLowerCase();
    const user = getState().auth.users.find(
      (registeredUser) => registeredUser.email === email && registeredUser.password === credentials.password
    );

    if (!user) {
      dispatch(loginFailed('Invalid email or password.'));
      return false;
    }

    dispatch(
      loginSuccess({
        user: toPublicUser(user),
        token: ensureAuthToken()
      })
    );

    return true;
  };
}

export function registerWithCredentials(credentials: AuthCredentials): AppThunk<boolean> {
  return (dispatch, getState) => {
    const validationError = validateCredentials(credentials);

    if (validationError) {
      dispatch(loginFailed(validationError));
      return false;
    }

    const email = credentials.email.trim().toLowerCase();

    if (getState().auth.users.some((user) => user.email === email)) {
      dispatch(loginFailed('User with this email already exists.'));
      return false;
    }

    dispatch(
      registerUser({
        user: createUserFromEmail(credentials.email, credentials.password),
        token: ensureAuthToken()
      })
    );

    return true;
  };
}

export function logoutUser(): AppThunk {
  return (dispatch) => {
    dispatch(logout());
  };
}
