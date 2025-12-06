import { createContext, useContext, useEffect, useState, useRef, ReactNode } from 'react';
import { getTrendingMovies, getMovieDetails, Movie } from '../services/tmdb';

interface MoviesContextType {
  movies: Movie[];
  loading: boolean;
  error: string | null;
}

const MoviesContext = createContext<MoviesContextType>({
  movies: [],
  loading: true,
  error: null,
});

export function MoviesProvider({ children }: { children: ReactNode }) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    // Prevent double-fetch in React.StrictMode
    if (hasFetchedRef.current) {
      console.log('[Movies] Already fetched, skipping...');
      return;
    }
    
    hasFetchedRef.current = true;

    async function fetchMovies() {
      try {
        console.log('[Movies] Fetching trending movies...');
        // Fetch top 4 trending movies
        const trending = await getTrendingMovies(4);
        console.log('[Movies] Trending movies fetched:', trending);
        
        // Fetch details with trailers for each movie
        const moviesWithDetails = await Promise.all(
          trending.map(async (movie) => {
            try {
              const details = await getMovieDetails(movie.id);
              const trailer = details.videos?.results?.find(
                (v: any) => v.type === 'Trailer' && v.site === 'YouTube'
              );
              
              return {
                ...movie,
                trailer: trailer?.key,
              };
            } catch (err) {
              console.error(`Failed to fetch details for movie ${movie.id}:`, err);
              return movie; // Return basic movie data if details fail
            }
          })
        );
        
        console.log('[Movies] Movies with details:', moviesWithDetails);
        console.log('[Movies] Setting movies state...');
        setMovies(moviesWithDetails);
        setError(null);
        console.log('[Movies] Movies state set, loading complete');
      } catch (err) {
        console.error('Failed to fetch movies:', err);
        setError('Failed to load movies');
      } finally {
        setLoading(false);
      }
    }
    
    fetchMovies();
  }, []);

  console.log('[MoviesProvider] Current state - movies:', movies.length, 'loading:', loading);

  return (
    <MoviesContext.Provider value={{ movies, loading, error }}>
      {children}
    </MoviesContext.Provider>
  );
}

export const useMovies = () => useContext(MoviesContext);
