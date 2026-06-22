import { createListenerMiddleware } from '@reduxjs/toolkit';
import { toPublicUser } from '@/helpers/auth';
import { clearAuthSession, saveAuthSession } from '@/helpers/authStorage';
import { loginSuccess, logout, registerUser } from './authSlice';

export const authListenerMiddleware = createListenerMiddleware();

authListenerMiddleware.startListening({
  actionCreator: loginSuccess,
  effect: (action) => {
    saveAuthSession(action.payload);
  }
});

authListenerMiddleware.startListening({
  actionCreator: registerUser,
  effect: (action) => {
    saveAuthSession({
      user: toPublicUser(action.payload.user),
      token: action.payload.token
    });
  }
});

authListenerMiddleware.startListening({
  actionCreator: logout,
  effect: () => {
    clearAuthSession();
  }
});
