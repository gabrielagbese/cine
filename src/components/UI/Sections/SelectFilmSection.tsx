import { useEffect, useRef, useState } from 'react';
import { useMoviesStore } from '../../../store/moviesStore';
import { useCartStore } from '../../../store/cartStore';
import { useSeatsStore } from '../../../store/seatsStore';
import { getPosterUrl } from '../../../services/tmdb';

export default function SelectFilmSection() {
  const [showTop, setShowTop] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [ticketQuantity, setTicketQuantity] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  
  const movies = useMoviesStore((state) => state.movies);
  const selectedMovie = useMoviesStore((state) => state.selectedMovie);
  const setSelectedMovie = useMoviesStore((state) => state.setSelectedMovie);
  const setCurrentMovieIndex = useMoviesStore((state) => state.setCurrentMovieIndex);
  const playingTrailer = useMoviesStore((state) => state.playingTrailer);
  const setPlayingTrailer = useMoviesStore((state) => state.setPlayingTrailer);
  const addItem = useCartStore((state) => state.addItem);
  const setMaxSeats = useSeatsStore((state) => state.setMaxSeats);
  const clearSeats = useSeatsStore((state) => state.clearSeats);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowTop(entry.intersectionRatio >= 0.5);
      },
      { threshold: 0.5 }
    );

    if (bottomRef.current) {
      observer.observe(bottomRef.current);
    }

    return () => {
      if (bottomRef.current) {
        observer.unobserve(bottomRef.current);
      }
    };
  }, []);

  // Sync currentIndex with Zustand store for cinema screen
  useEffect(() => {
    setCurrentMovieIndex(currentIndex);
  }, [currentIndex, setCurrentMovieIndex]);

  if (movies.length === 0) {
    return (
      <section id="select-film" className="section-wrapper">
        <div className={`section-top transition-opacity duration-250 ${showTop ? 'opacity-100' : 'opacity-0'}`}>
          <div className="backdrop-blur-md bg-gray-700/20 border border-white/20 rounded-lg shadow-xl px-6 py-3">
            <h3 className="text-white text-lg font-semibold">Select Film</h3>
          </div>
        </div>
        
        <div ref={bottomRef} className="section-bottom">
          <div className="w-full sm:w-2/3 md:w-3/4 lg:w-1/2 h-full backdrop-blur-md bg-gray-700/20 border border-white/20 rounded-lg shadow-xl overflow-hidden">
            <div className="flex items-center justify-center h-full">
              <p className="text-white text-lg">Loading movies...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const currentMovie = movies[currentIndex];
  const isSelected = selectedMovie?.id === currentMovie.id;
  const TICKET_PRICE = 12.99;

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? movies.length - 1 : prev - 1));
    setTicketQuantity(0);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === movies.length - 1 ? 0 : prev + 1));
    setTicketQuantity(0);
  };

  const handleSelect = () => {
    if (isSelected) {
      setSelectedMovie(null);
      setTicketQuantity(0);
      // Clear seat selections when deselecting movie
      clearSeats();
      setMaxSeats(0);
    } else {
      setSelectedMovie(currentMovie);
      setTicketQuantity(1);
      // Clear previous seat selections
      clearSeats();
      setMaxSeats(0);
    }
  };

  const handleQuantityChange = (delta: number) => {
    setTicketQuantity((prev) => Math.max(0, Math.min(10, prev + delta)));
  };

  const handleAddToCart = () => {
    if (ticketQuantity > 0 && isSelected) {
      addItem(
        {
          id: `ticket-${currentMovie.id}`,
          name: `${currentMovie.title} - Ticket`,
          price: TICKET_PRICE,
        },
        ticketQuantity
      );
      
      // Set max seats equal to number of tickets purchased
      setMaxSeats(ticketQuantity);
      // Clear any previous seat selections when adding new tickets
      clearSeats();
      
      // Reset quantity after adding
      setTicketQuantity(0);
    }
  };

  // Get genre names (simplified for now)
  const getGenres = () => {
    const genreMap: { [key: number]: string } = {
      28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
      80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family',
      14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music',
      9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi', 10770: 'TV',
      53: 'Thriller', 10752: 'War', 37: 'Western'
    };
    
    return currentMovie.genre_ids
      ?.slice(0, 2)
      .map((id) => genreMap[id] || '')
      .filter(Boolean)
      .join(' • ') || 'Drama';
  };

  return (
    <section id="select-film" className="section-wrapper">
      <div className={`section-top transition-opacity duration-250 ${showTop ? 'opacity-100' : 'opacity-0'}`}>
        <div className="backdrop-blur-md bg-gray-700/20 border border-white/20 rounded-lg shadow-xl px-6 py-3">
          <h3 className="text-white text-lg font-semibold">Select Film</h3>
        </div>
      </div>
      
      <div ref={bottomRef} className="section-bottom">
        <div className="w-full sm:w-2/3 md:w-3/4 lg:w-1/2 h-full backdrop-blur-md bg-gray-700/20 border border-white/20 rounded-lg shadow-xl overflow-hidden">
          <div className="flex items-center justify-center h-full px-10 md:px-14 py-3 relative">
            {/* Arrow Navigation */}
            <button
              onClick={handlePrevious}
              className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white text-xl md:text-2xl transition-all z-10"
              aria-label="Previous movie"
            >
              ‹
            </button>
            
            <button
              onClick={handleNext}
              className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white text-xl md:text-2xl transition-all z-10"
              aria-label="Next movie"
            >
              ›
            </button>

            {/* Content - Horizontal Layout */}
            <div className="flex items-center justify-center gap-2.5 md:gap-4 py-2 w-full">
              {/* Left: Movie Poster */}
              <div className="w-20 md:w-28 lg:w-32 shrink-0">
                <div className="aspect-2/3 bg-white/5 border border-white/10 rounded-md  lg:m-2 overflow-hidden">
                  {currentMovie.poster_path && (
                    <img 
                      src={getPosterUrl(currentMovie.poster_path)} 
                      alt={currentMovie.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>

              {/* Right: Movie Info and Controls */}
              <div className="flex flex-col gap-0.5 md:gap-1 flex-1 min-w-0">
                {/* Movie Title & Info */}
                <div>
                  <h2 className="text-sm md:text-lg lg:text-xl font-bold text-white leading-tight line-clamp-1">
                    {currentMovie.title}
                  </h2>
                  <p className="text-[10px] md:text-xs text-gray-300 mt-0.5 leading-tight">
                    {getGenres()} • {currentMovie.release_date?.substring(0, 4) || 'N/A'}
                  </p>
                  <p className="text-[10px] md:text-xs text-gray-400 leading-tight">
                    ⭐ {currentMovie.vote_average?.toFixed(1) || 'N/A'}/10
                  </p>
                </div>

                {/* Select Button or Ticket Controls */}
                {!isSelected ? (
                  <div className="flex gap-2 w-full mt-0.5">
                    <button
                      onClick={handleSelect}
                      className="flex-1 px-3 py-1.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/40 rounded-lg text-white text-xs md:text-sm font-semibold transition-all"
                    >
                      Select Movie
                    </button>
                    {currentMovie.trailer && (
                      <button
                        onClick={() => setPlayingTrailer(!playingTrailer)}
                        className="px-3 py-1.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/40 rounded-lg text-white text-xs md:text-sm font-semibold transition-all flex items-center gap-1"
                      >
                        <span>{playingTrailer ? '⏹' : '▶'}</span> {playingTrailer ? 'Stop' : 'Trailer'}
                      </button>
                    )}
                  </div>
                ) : (
                  <>
                    {/* Price Display */}
                    <p className="text-[11px] md:text-xs text-gray-300 leading-tight mt-0.5">
                      ${TICKET_PRICE.toFixed(2)} per ticket
                    </p>

                    {/* Ticket Quantity Controls */}
                    <div className="flex items-center justify-start gap-2">
                      <button
                        onClick={() => handleQuantityChange(-1)}
                        disabled={ticketQuantity === 0}
                        className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center bg-white/10 hover:bg-white/20 disabled:bg-white/5 disabled:cursor-not-allowed backdrop-blur-sm border border-white/30 rounded-lg text-white text-base md:text-lg font-bold transition-all"
                        aria-label="Decrease tickets"
                      >
                        −
                      </button>
                      
                      <span className="text-base md:text-lg font-bold text-white min-w-8 text-center">
                        {ticketQuantity}
                      </span>
                      
                      <button
                        onClick={() => handleQuantityChange(1)}
                        disabled={ticketQuantity >= 10}
                        className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center bg-white/10 hover:bg-white/20 disabled:bg-white/5 disabled:cursor-not-allowed backdrop-blur-sm border border-white/30 rounded-lg text-white text-base md:text-lg font-bold transition-all"
                        aria-label="Increase tickets"
                      >
                        +
                      </button>
                    </div>

                    {/* Add to Cart and Remove Buttons - Side by Side */}
                    <div className="flex gap-2 w-full mt-0.5">
                      <button
                        onClick={handleAddToCart}
                        disabled={ticketQuantity === 0}
                        className="flex-1/2 lg:px-2 py-1.5 bg-white/10 hover:bg-white/20 disabled:bg-white/5 disabled:cursor-not-allowed backdrop-blur-sm border border-white/40 rounded-lg text-white text-[11px] md:text-xs font-semibold transition-all"
                      >
                        Add to Cart
                      </button>

                      <button
                        onClick={handleSelect}
                        className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 backdrop-blur-sm border border-red-500/40 rounded-lg text-red-300 text-[11px] md:text-xs font-medium transition-all"
                      >
                        Remove
                      </button>
                    </div>
                  </>
                )}

                {/* Indicator Dots */}
                <div className="flex gap-1.5 justify-center mt-1">
                  {movies.map((_, index) => (
                    <div
                      key={index}
                      className={`w-1.5 h-1.5 rounded-full transition-all ${
                        index === currentIndex ? 'bg-white w-5' : 'bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
