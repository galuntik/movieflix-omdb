export type MovieType = 'movie' | 'series' | 'episode' | 'game';

export interface MovieBase {
  imdbID: string;
  Title: string;
  Year: string;
  Type: MovieType;
  Poster: string;
}

export interface MovieSearchItem extends MovieBase {}

export interface CustomMovie extends MovieSearchItem {
  Plot: string;
  createdBy: string;
  createdAt: string;
  isCustom: true;
}

export interface CustomMovieDraft {
  title: string;
  year: string;
  type: MovieType;
  poster: string;
  plot: string;
}

export interface MovieRating {
  Source: string;
  Value: string;
}

export interface MovieDetails extends MovieBase {
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Ratings: MovieRating[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  DVD?: string;
  BoxOffice?: string;
  Production?: string;
  Website?: string;
}

export interface OmdbSearchSuccess {
  Search: MovieSearchItem[];
  totalResults: string;
  Response: 'True';
}

export interface OmdbErrorResponse {
  Response: 'False';
  Error: string;
}

export type OmdbSearchResponse = OmdbSearchSuccess | OmdbErrorResponse;
export type OmdbDetailsResponse = (MovieDetails & { Response: 'True' }) | OmdbErrorResponse;

export interface SearchFilters {
  query: string;
  year: string;
  type: MovieType | '';
  page: number;
}
