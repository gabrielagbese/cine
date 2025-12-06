import { useEffect, useRef, useState } from 'react';
import { useMoviesStore } from '../../../store/moviesStore';
import { useSeatsStore } from '../../../store/seatsStore';
import { useCartStore } from '../../../store/cartStore';

export default function SeatsSection() {
  const [showTop, setShowTop] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const selectedMovie = useMoviesStore((state) => state.selectedMovie);
  const selectedSeats = useSeatsStore((state) => state.selectedSeats);
  const maxSeats = useSeatsStore((state) => state.maxSeats);
  const cartItems = useCartStore((state) => state.items);

  // Get ticket count from cart
  const ticketCount = cartItems
    .filter((item) => item.id.startsWith('ticket-'))
    .reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowTop(entry.intersectionRatio >= 0.5);
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} id="seats" className="section-wrapper">
      <div className={`section-top transition-opacity duration-250 ${showTop ? 'opacity-100' : 'opacity-0'}`}>
        <div className="backdrop-blur-md bg-gray-700/20 border border-white/20 rounded-lg shadow-xl px-6 py-3">
          <h3 className="text-white text-lg font-semibold">Select Seats</h3>
        </div>
      </div>
      
      {/* Instructions and seat counter right below section-top */}
      {!selectedMovie ? (
        <div className="w-full flex justify-center mt-4 px-4">
          <p className="text-sm md:text-base text-gray-300 text-center max-w-md">
            🎬 Please select a movie first to unlock seat selection
          </p>
        </div>
      ) : ticketCount === 0 ? (
        <div className="w-full flex justify-center mt-4 px-4">
          <p className="text-sm md:text-base text-gray-300 text-center max-w-md">
            🎫 Purchase tickets before selecting seats
          </p>
        </div>
      ) : (
        <div className="w-full flex justify-center mt-4 px-4">
          <div className="flex flex-col gap-2 items-center">
            <p className="text-xs md:text-sm text-gray-300 text-center">
              🖱️ Click chairs in the 3D scene • Use mouse to orbit and see all seats
            </p>
            <div className="flex items-center gap-2 text-xs md:text-sm">
              <span className="text-white font-bold">{selectedSeats.length}</span>
              <span className="text-gray-300">of</span>
              <span className="text-white font-bold">{maxSeats}</span>
              <span className="text-gray-300">seats •</span>
              {selectedSeats.length > 0 && (
                <span className="text-yellow-300 font-semibold">
                  {selectedSeats.join(', ')}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
