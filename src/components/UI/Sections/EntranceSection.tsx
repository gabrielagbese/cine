import { useEffect, useRef, useState } from 'react';
import { useMoviesStore } from '../../../store/moviesStore';
import { getPosterUrl } from '../../../services/tmdb';

export default function EntranceSection() {
  const [showTop, setShowTop] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const movies = useMoviesStore((state) => state.movies);
  const [currentPosterIndex, setCurrentPosterIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowTop(entry.intersectionRatio >= 0.5);
      },
      { threshold: 0.5 } // Trigger when 50% visible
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

  // Cycle through movie posters every 3 seconds
  useEffect(() => {
    if (movies.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentPosterIndex((prev) => (prev + 1) % movies.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [movies.length]);

  const currentMovie = movies[currentPosterIndex];

  // Debug logging
  useEffect(() => {
    console.log('[EntranceSection] Movies:', movies);
    console.log('[EntranceSection] Current movie:', currentMovie);
  }, [movies, currentMovie]);

  return (
    <section id="entrance" className="section-wrapper">
      <div className={`section-top transition-opacity duration-250 ${showTop ? 'opacity-100' : 'opacity-0'}`}>
        <div className="backdrop-blur-md bg-gray-700/20 border border-white/20 rounded-lg shadow-xl ">
          <h3 className="text-white text-lg p-2 font-semibold">Welcome</h3>
        </div>
      </div>
      
      <div ref={bottomRef} className="section-bottom">
        <div className="w-full sm:w-2/3 md:w-3/4 lg:w-1/2 h-full backdrop-blur-md bg-gray-700/20 border border-white/20 rounded-lg shadow-xl">
          <div className="flex justify-between h-full gap-2 md:gap-4 p-2 md:p-3">
            {/* Main Section - Title and description */}
            <div className="flex flex-col justify-between flex-1 min-w-0">
              <div className="flex flex-col gap-1 md:gap-2">
                <h1 className="text-lg md:text-2xl lg:text-3xl font-bold text-white leading-tight">
                  Welcome to Cinema 3D
                </h1>
                <p className="text-xs md:text-sm text-gray-300">
                  Step into an immersive cinematic experience where reality meets imagination
                </p>
              </div>
              <p className="text-xs md:text-sm text-gray-300 mt-auto">Made by G</p>
            </div>

            {/* Showing Section - Cycling posters */}
            <div className="flex flex-col gap-1 md:gap-2 border-l pl-2 md:pl-3 border-white/10" style={{ width: 'clamp(80px, 25%, 140px)' }}>
              <p className="text-[10px] md:text-xs text-gray-300 whitespace-nowrap">Now Showing:</p>
              <div className="aspect-2/3 bg-white/5 border border-white/10 rounded-md overflow-hidden relative flex-1">
                {currentMovie && currentMovie.poster_path && (
                  <img 
                    src={getPosterUrl(currentMovie.poster_path)} 
                    alt={currentMovie.title}
                    className="w-full h-full object-cover transition-opacity duration-500"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
