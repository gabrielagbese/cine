import axios from 'axios';

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// Create axios instance with base configuration
const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
  },
});

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
  trailer?: string; // YouTube key
}

export async function getTrendingMovies(limit = 4): Promise<Movie[]> {
  try {
    console.log('[TMDB Service] Fetching trending movies with API key:', TMDB_API_KEY?.substring(0, 10) + '...');
    const response = await tmdbApi.get('/trending/movie/week');
    console.log('[TMDB Service] Response:', response.data);
    return response.data.results.slice(0, limit);
  } catch (error) {
    console.error('[TMDB Service] Error fetching trending movies:', error);
    throw error;
  }
}

export async function getMovieDetails(movieId: number) {
  try {
    const response = await tmdbApi.get(`/movie/${movieId}`, {
      params: {
        append_to_response: 'videos',
      },
    });
    return response.data;
  } catch (error) {
    console.error(`[TMDB Service] Error fetching details for movie ${movieId}:`, error);
    throw error;
  }
}

export function getImageUrl(path: string | null): string {
  if (!path) return '';
  return `${IMAGE_BASE_URL}${path}`;
}

export function getPosterUrl(path: string | null): string {
  return getImageUrl(path);
}
