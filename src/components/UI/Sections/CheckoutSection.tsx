import { useEffect, useRef, useState } from 'react';
import { useCartStore } from '../../../store/cartStore';

interface CheckoutSectionProps {
  onOpenCart: () => void;
}

export default function CheckoutSection({ onOpenCart }: CheckoutSectionProps) {
  const [showTop, setShowTop] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const items = useCartStore((state) => state.items);
  
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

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

  return (
    <section id="checkout" className="section-wrapper">
      <div className={`section-top transition-opacity duration-250 ${showTop ? 'opacity-100' : 'opacity-0'}`}>
        <div className="backdrop-blur-md bg-gray-700/20 border border-white/20 rounded-lg shadow-xl px-6 py-3">
          <h3 className="text-white text-lg font-semibold">Checkout</h3>
        </div>
      </div>
      
      <div ref={bottomRef} className="section-bottom">
        <div className="w-full sm:w-2/3 md:w-3/4 lg:w-1/2 h-full backdrop-blur-md bg-gray-700/20 border border-white/20 rounded-lg shadow-xl">
          <div className="flex flex-col h-full p-3 md:p-4">
            {/* Top section - Title and Description in compact layout */}
            <div className="flex-1 flex flex-col justify-center gap-2">
              <h2 className="text-sm md:text-base lg:text-lg font-bold text-white text-center">
                Ready to Complete Your Order?
              </h2>
              
              <p className="text-xs text-gray-300 text-center">
                Review selections and checkout
              </p>

              {/* Cart Summary */}
              {itemCount > 0 ? (
                <p className="text-xs md:text-sm text-white font-semibold text-center">
                  {itemCount} {itemCount === 1 ? 'item' : 'items'} in cart
                </p>
              ) : (
                <p className="text-xs text-gray-400 text-center">Cart is empty</p>
              )}

              {/* Open Cart Button */}
              <button
                onClick={onOpenCart}
                className="mx-auto px-4 py-2 bg-white text-black font-bold text-xs md:text-sm rounded-lg hover:bg-gray-200 transition-all shadow-lg"
              >
                {itemCount > 0 ? 'View Cart & Checkout' : 'View Cart'}
              </button>
            </div>

            {/* Footer - Compact */}
            <div className="border-t border-white/10 pt-2 text-center">
              
              <p className="text-[9px] text-gray-500">
                &copy; 2024 Cinema 3D Experience
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
