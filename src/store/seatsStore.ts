import { create } from 'zustand';

interface SeatsStore {
  selectedSeats: string[];
  maxSeats: number;
  selectSeat: (seatId: string) => void;
  clearSeats: () => void;
  setMaxSeats: (max: number) => void;
}

export const useSeatsStore = create<SeatsStore>((set, get) => ({
  selectedSeats: [],
  maxSeats: 0,
  
  selectSeat: (seatId: string) => {
    set((state) => {
      const isSelected = state.selectedSeats.includes(seatId);
      
      if (isSelected) {
        // Deselect the seat
        return {
          selectedSeats: state.selectedSeats.filter((id) => id !== seatId),
        };
      } else {
        // Select the seat only if under max limit
        if (state.selectedSeats.length < state.maxSeats) {
          return {
            selectedSeats: [...state.selectedSeats, seatId],
          };
        }
        return state; // Don't select if at max
      }
    });
  },
  
  clearSeats: () => {
    set({ selectedSeats: [] });
  },
  
  setMaxSeats: (max: number) => {
    set({ maxSeats: max });
    // Clear seats if current selection exceeds new max
    const currentSeats = get().selectedSeats;
    if (currentSeats.length > max) {
      set({ selectedSeats: currentSeats.slice(0, max) });
    }
  },
}));
