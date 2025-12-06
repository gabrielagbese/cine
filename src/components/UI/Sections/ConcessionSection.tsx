import { useEffect, useRef, useState } from 'react';
import { useCartStore } from '../../../store/cartStore';

interface ConcessionItem {
  id: string;
  name: string;
  emoji: string;
  price: number;
}

const CONCESSION_ITEMS: ConcessionItem[] = [
  { id: 'popcorn', name: 'Popcorn', emoji: '🍿', price: 8.99 },
  { id: 'soda', name: 'Soda', emoji: '🥤', price: 5.99 },
  { id: 'water', name: 'Water', emoji: '💧', price: 3.99 },
];

export default function ConcessionSection() {
  const [showTop, setShowTop] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});
  const bottomRef = useRef<HTMLDivElement>(null);
  const addItem = useCartStore((state) => state.addItem);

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

  const getCurrentItem = () => CONCESSION_ITEMS[currentIndex];

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? CONCESSION_ITEMS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === CONCESSION_ITEMS.length - 1 ? 0 : prev + 1));
  };

  const handleQuantityChange = (delta: number) => {
    const currentItem = getCurrentItem();
    setQuantities((prev) => {
      const currentQty = prev[currentItem.id] || 0;
      const newQty = Math.max(0, currentQty + delta);
      return { ...prev, [currentItem.id]: newQty };
    });
  };

  const handleAddToCart = () => {
    const currentItem = getCurrentItem();
    const quantity = quantities[currentItem.id] || 0;
    
    if (quantity > 0) {
      addItem(
        {
          id: currentItem.id,
          name: currentItem.name,
          price: currentItem.price,
        },
        quantity
      );
      
      // Reset quantity after adding to cart
      setQuantities((prev) => ({ ...prev, [currentItem.id]: 0 }));
    }
  };

  const currentItem = getCurrentItem();
  const currentQuantity = quantities[currentItem.id] || 0;

  return (
    <section id="concession" className="section-wrapper">
      <div className={`section-top transition-opacity duration-250 ${showTop ? 'opacity-100' : 'opacity-0'}`}>
        <div className="backdrop-blur-md bg-gray-700/20 border border-white/20 rounded-lg shadow-xl px-6 py-3">
          <h3 className="text-white text-lg font-semibold">Concessions</h3>
        </div>
      </div>
      
      <div ref={bottomRef} className="section-bottom">
        <div className="w-full sm:w-2/3 md:w-3/4 lg:w-1/2 h-full backdrop-blur-md bg-gray-700/20 border border-white/20 rounded-lg shadow-xl overflow-hidden">
          <div className="flex items-center justify-center h-full px-12 md:px-16 py-3 relative">
            {/* Arrow Navigation */}
            <button
              onClick={handlePrevious}
              className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white text-xl md:text-2xl transition-all z-10"
              aria-label="Previous item"
            >
              ‹
            </button>
            
            <button
              onClick={handleNext}
              className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white text-xl md:text-2xl transition-all z-10"
              aria-label="Next item"
            >
              ›
            </button>

            {/* Content - Horizontal Layout */}
            <div className="flex items-center justify-center gap-4 md:gap-8 w-full">
              {/* Left: Emoji */}
              <div className="text-5xl md:text-6xl lg:text-7xl select-none leading-none shrink-0">
                {currentItem.emoji}
              </div>

              {/* Right: Info and Controls */}
              <div className="flex flex-col gap-1.5 md:gap-2 flex-1 min-w-0">
                {/* Item Name & Price */}
                <div className="text-center">
                  <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white leading-tight">
                    {currentItem.name}
                  </h2>
                  <p className="text-sm md:text-base text-gray-300">
                    ${currentItem.price.toFixed(2)}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center justify-center gap-3 md:gap-4">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    disabled={currentQuantity === 0}
                    className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 disabled:bg-white/5 disabled:cursor-not-allowed backdrop-blur-sm border border-white/30 rounded-lg text-white text-xl font-bold transition-all"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  
                  <span className="text-xl md:text-2xl font-bold text-white min-w-10 text-center">
                    {currentQuantity}
                  </span>
                  
                  <button
                    onClick={() => handleQuantityChange(1)}
                    className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white text-xl font-bold transition-all"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  disabled={currentQuantity === 0}
                  className="w-full px-4 py-2 bg-white/10 hover:bg-white/20 disabled:bg-white/5 disabled:cursor-not-allowed backdrop-blur-sm border border-white/40 rounded-lg text-white text-sm md:text-base font-semibold transition-all"
                >
                  Add to Cart
                </button>

                {/* Indicator Dots */}
                <div className="flex gap-1.5 justify-center">
                  {CONCESSION_ITEMS.map((_, index) => (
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
