import { useState } from 'react';
import { useCartStore } from '../../store/cartStore';

interface NavigationProps {
  loading: boolean;
  onCartClick: () => void;
  onInfoClick: () => void;
}

const segments = [
  { id: 'entrance', label: 'Entrance' },
  { id: 'concession', label: 'Concession' },
  { id: 'hall', label: 'Cinema Hall' },
  { id: 'seats', label: 'Seats' },
  { id: 'checkout', label: 'Checkout' },
];

export default function Navigation({ loading, onCartClick, onInfoClick }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleNavClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="relative">
      {/* Navigation Bar */}
      <nav className="bg-black px-4 md:px-12 py-2 md:py-4 flex items-center justify-between border-b border-white/10 relative z-20">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 md:w-8 md:h-8 bg-white rounded flex items-center justify-center">
            <svg className="w-4 h-4 md:w-5 md:h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l-5.5 9h11z M7 12l-5 8h20l-5-8z"/>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-xs md:text-sm font-bold text-white cinema-title">Cinema 3D</span>
            <span className="text-[10px] md:text-xs text-gray-400">Experience</span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        {!loading && (
          <div className="hidden md:flex items-center gap-8">
            {segments.map((segment) => (
              <button
                key={segment.id}
                onClick={() => handleNavClick(segment.id)}
                className="text-sm text-gray-300 hover:text-white transition-colors"
              >
                {segment.label}
              </button>
            ))}
          </div>
        )}

        {/* Icon Buttons & Mobile Menu */}
        {!loading && (
          <div className="flex items-center gap-3">
            {/* Shopping Cart Button with Badge */}
            <button 
              onClick={onCartClick}
              className="relative p-2 md:p-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-lg text-white transition-all hover:scale-105"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </button>

            {/* Info Button */}
            <button 
              onClick={onInfoClick}
              className="p-2 md:p-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-lg text-white transition-all hover:scale-105"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        )}
      </nav>

      {/* Mobile Menu Dropdown - Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-lg border-b border-white/10 z-50">
          <div className="flex flex-col px-4 py-3 gap-3">
            {segments.map((segment) => (
              <button
                key={segment.id}
                onClick={() => handleNavClick(segment.id)}
                className="text-sm text-gray-300 hover:text-white transition-colors py-2 text-left"
              >
                {segment.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
