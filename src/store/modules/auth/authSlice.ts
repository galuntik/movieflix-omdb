import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { MOCK_USER, toPublicUser } from '@/helpers/auth';
import { loadAuthSession } from '@/helpers/authStorage';
import type { AuthSession, AuthState, RegisteredUser } from '@/types/auth';

const storedSession = loadAuthSession();

const initialState: AuthState = {
  user: storedSession?.user ?? null,
  token: storedSession?.token ?? null,
  users: [MOCK_USER],
  error: null,
  isAuthenticated: Boolean(storedSession?.token && storedSession.user)
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess(state, action: PayloadAction<AuthSession>) {
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
        isAuthenticated: true
      };
    },
    registerUser(state, action: PayloadAction<{ user: RegisteredUser; token: string }>) {
      const exists = state.users.some((user) => user.email === action.payload.user.email);

      if (exists) {
        return {
          ...state,
          error: 'User with this email already exists.'
        };
      }

      return {
        ...state,
        users: [...state.users, action.payload.user],
        user: toPublicUser(action.payload.user),
        token: action.payload.token,
        error: null,
        isAuthenticated: true
      };
    },
    loginFailed(state, action: PayloadAction<string>) {
      return {
        ...state,
        user: null,
        token: null,
        error: action.payload,
        isAuthenticated: false
      };
    },
    logout(state) {
      return {
        ...state,
        user: null,
        token: null,
        error: null,
        isAuthenticated: false
      };
    }
  }
});

export const { loginFailed, loginSuccess, logout, registerUser } = authSlice.actions;
export const authReducer = authSlice.reducer;
