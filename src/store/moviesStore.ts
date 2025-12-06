import { create } from 'zustand';
import { getTrendingMovies, getMovieDetails, Movie } from '../services/tmdb';

interface MoviesStore {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  selectedMovie: Movie | null;
  currentMovieIndex: number;
  playingTrailer: boolean;
  fetchMovies: () => Promise<void>;
  setSelectedMovie: (movie: Movie | null) => void;
  setCurrentMovieIndex: (index: number) => void;
  setPlayingTrailer: (playing: boolean) => void;
}

export const useMoviesStore = create<MoviesStore>((set) => ({
  movies: [],
  loading: true,
  error: null,
  selectedMovie: null,
  currentMovieIndex: 0,
  playingTrailer: false,
  
  fetchMovies: async () => {
    try {
      console.log('[Zustand Store] Fetching trending movies...');
      set({ loading: true, error: null });
      
      // Fetch top 4 trending movies
      const trending = await getTrendingMovies(4);
      console.log('[Zustand Store] Trending movies fetched:', trending);
      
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
            return movie;
          }
        })
      );
      
      console.log('[Zustand Store] Movies with details:', moviesWithDetails);
      set({ movies: moviesWithDetails, loading: false });
      console.log('[Zustand Store] State updated successfully');
    } catch (err) {
      console.error('[Zustand Store] Failed to fetch movies:', err);
      set({ error: 'Failed to load movies', loading: false });
    }
  },
  
  setSelectedMovie: (movie) => {
    set({ selectedMovie: movie });
  },
  
  setCurrentMovieIndex: (index) => {
    set({ currentMovieIndex: index, playingTrailer: false }); // Stop trailer when changing movie
  },
  
  setPlayingTrailer: (playing) => {
    set({ playingTrailer: playing });
  },
}));
