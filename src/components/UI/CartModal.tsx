import { useCartStore } from '../../store/cartStore';
import { useSeatsStore } from '../../store/seatsStore';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartModal({ isOpen, onClose }: CartModalProps) {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);
  const selectedSeats = useSeatsStore((state) => state.selectedSeats);

  if (!isOpen) return null;

  // Calculate totals
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={handleOverlayClick}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative w-full max-w-md max-h-[85vh] backdrop-blur-xl bg-gray-800/40 border border-white/20 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-3 md:p-4 border-b border-white/10 shrink-0">
          <h2 className="text-lg md:text-xl font-bold text-white">Your Cart</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-all shrink-0"
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-3 md:p-4 min-h-0">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-center py-8">
              <p className="text-lg md:text-xl text-gray-300">Your cart is empty</p>
              <p className="text-sm text-gray-400">Add some items to get started!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-2 p-2 md:p-3 bg-white/5 border border-white/10 rounded-lg"
                >
                  {/* Item Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm md:text-base font-semibold text-white truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-gray-400">
                      ${item.price.toFixed(2)} each
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => {
                        if (item.quantity > 1) {
                          updateQuantity(item.id, item.quantity - 1);
                        } else {
                          removeItem(item.id);
                        }
                      }}
                      className="w-6 h-6 flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 rounded text-white text-sm font-bold transition-all"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="text-white font-semibold min-w-5 text-center text-sm">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 rounded text-white text-sm font-bold transition-all"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  {/* Price & Remove */}
                  <div className="flex flex-col items-end gap-0.5 shrink-0">
                    <p className="text-sm font-bold text-white whitespace-nowrap">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-xs text-red-400 hover:text-red-300 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              {/* Selected Seats Info */}
              {selectedSeats.length > 0 && (
                <div className="p-2 md:p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                  <p className="text-xs md:text-sm text-yellow-200 font-semibold">
                    Selected Seats: {selectedSeats.join(', ')}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-white/10 p-3 md:p-4 space-y-2 shrink-0">
            {/* Totals */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs md:text-sm text-gray-300">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs md:text-sm text-gray-300">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="h-px bg-white/10" />
              <div className="flex justify-between text-base md:text-lg font-bold text-white">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to clear your cart?')) {
                    clearCart();
                  }
                }}
                className="flex-1 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-200 font-semibold rounded-lg transition-all text-xs md:text-sm"
              >
                Clear
              </button>
              <button
                onClick={() => {
                  alert('Checkout functionality coming soon!');
                }}
                className="flex-1 py-2 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-all text-xs md:text-sm"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
