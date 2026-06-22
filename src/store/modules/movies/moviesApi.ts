import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { MovieDetails, OmdbDetailsResponse, OmdbSearchResponse, SearchFilters } from '@/types/movie';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY ?? '';

interface SearchMoviesArgs extends SearchFilters {}

function ensureSuccess<T extends { Response: 'True' }>(
  response: T | { Response: 'False'; Error: string }
): { data: T } | { error: { status: 'CUSTOM_ERROR'; error: string } } {
  if (response.Response === 'False') {
    return {
      error: {
        status: 'CUSTOM_ERROR',
        error: response.Error
      }
    };
  }

  return { data: response };
}

export const moviesApi = createApi({
  reducerPath: 'moviesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://www.omdbapi.com/',
    paramsSerializer: (params) => new URLSearchParams(params as Record<string, string>).toString()
  }),
  tagTypes: ['Movies'],
  endpoints: (builder) => ({
    searchMovies: builder.query<Extract<OmdbSearchResponse, { Response: 'True' }>, SearchMoviesArgs>({
      async queryFn({ query, page, type, year }, _api, _extraOptions, baseQuery) {
        const result = await baseQuery({
          url: '',
          params: {
            apikey: API_KEY,
            s: query,
            page: String(page),
            ...(type ? { type } : {}),
            ...(year ? { y: year } : {})
          }
        });

        if (result.error) {
          return { error: result.error };
        }

        return ensureSuccess(result.data as OmdbSearchResponse);
      },
      providesTags: ['Movies']
    }),
    getMovieById: builder.query<MovieDetails, string>({
      async queryFn(id, _api, _extraOptions, baseQuery) {
        const result = await baseQuery({
          url: '',
          params: {
            apikey: API_KEY,
            i: id,
            plot: 'full'
          }
        });

        if (result.error) {
          return { error: result.error };
        }

        return ensureSuccess(result.data as OmdbDetailsResponse);
      },
      providesTags: (_result, _error, id) => [{ type: 'Movies', id }]
    })
  })
});

export const { useGetMovieByIdQuery, useSearchMoviesQuery } = moviesApi;
