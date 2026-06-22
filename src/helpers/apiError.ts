import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';

export function getApiErrorMessage(error: FetchBaseQueryError | SerializedError | undefined, fallback: string): string {
  if (!error) {
    return fallback;
  }

  if ('error' in error && typeof error.error === 'string') {
    return error.error;
  }

  if ('data' in error && error.data && typeof error.data === 'object' && 'Error' in error.data) {
    const omdbError = error.data.Error;
    return typeof omdbError === 'string' ? omdbError : fallback;
  }

  if ('message' in error && error.message) {
    return error.message;
  }

  return fallback;
}
