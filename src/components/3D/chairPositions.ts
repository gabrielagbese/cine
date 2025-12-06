interface ChairPosition {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  seatId: string;
}

export const chairPositions: ChairPosition[] = [
  //row A
  { seatId: 'A1', position: [21.5, -8, -24], scale: [4, 3, 3] },
  { seatId: 'A2', position: [17.5, -8, -24], scale: [4, 3, 3] },
  { seatId: 'A3', position: [13.5, -8, -24], scale: [4, 3, 3] },
  { seatId: 'A4', position: [9.5, -8, -24], scale: [4, 3, 3] },
  { seatId: 'A5', position: [5.5, -8, -24], scale: [4, 3, 3] },
  
  { seatId: 'A6', position: [-5.5, -8, -24], scale: [4, 3, 3] },
  { seatId: 'A7', position: [-9.5, -8, -24], scale: [4, 3, 3] },
  { seatId: 'A8', position: [-13.5, -8, -24], scale: [4, 3, 3] },
  { seatId: 'A9', position: [-17.5, -8, -24], scale: [4, 3, 3] },
  { seatId: 'A10', position: [-21.5, -8, -24], scale: [4, 3, 3] },

  //row B
  { seatId: 'B1', position: [21.5, -6, -19], scale: [4, 3, 3] },
  { seatId: 'B2', position: [17.5, -6, -19], scale: [4, 3, 3] },
  { seatId: 'B3', position: [13.5, -6, -19], scale: [4, 3, 3] },
  { seatId: 'B4', position: [9.5, -6, -19], scale: [4, 3, 3] },
  { seatId: 'B5', position: [5.5, -6, -19], scale: [4, 3, 3] },
  
  { seatId: 'B6', position: [-5.5, -6, -19], scale: [4, 3, 3] },
  { seatId: 'B7', position: [-9.5, -6, -19], scale: [4, 3, 3] },
  { seatId: 'B8', position: [-13.5, -6, -19], scale: [4, 3, 3] },
  { seatId: 'B9', position: [-17.5, -6, -19], scale: [4, 3, 3] },
  { seatId: 'B10', position: [-21.5, -6, -19], scale: [4, 3, 3] },

  //row C
  { seatId: 'C1', position: [21.5, -4, -14], scale: [4, 3, 3] },
  { seatId: 'C2', position: [17.5, -4, -14], scale: [4, 3, 3] },
  { seatId: 'C3', position: [13.5, -4, -14], scale: [4, 3, 3] },
  { seatId: 'C4', position: [9.5, -4, -14], scale: [4, 3, 3] },
  { seatId: 'C5', position: [5.5, -4, -14], scale: [4, 3, 3] },
  
  { seatId: 'C6', position: [-5.5, -4, -14], scale: [4, 3, 3] },
  { seatId: 'C7', position: [-9.5, -4, -14], scale: [4, 3, 3] },
  { seatId: 'C8', position: [-13.5, -4, -14], scale: [4, 3, 3] },
  { seatId: 'C9', position: [-17.5, -4, -14], scale: [4, 3, 3] },
  { seatId: 'C10', position: [-21.5, -4, -14], scale: [4, 3, 3] },

  //row D
  { seatId: 'D1', position: [21.5, -2, -9], scale: [4, 3, 3] },
  { seatId: 'D2', position: [17.5, -2, -9], scale: [4, 3, 3] },
  { seatId: 'D3', position: [13.5, -2, -9], scale: [4, 3, 3] },
  { seatId: 'D4', position: [9.5, -2, -9], scale: [4, 3, 3] },
  { seatId: 'D5', position: [5.5, -2, -9], scale: [4, 3, 3] },
  
  { seatId: 'D6', position: [-5.5, -2, -9], scale: [4, 3, 3] },
  { seatId: 'D7', position: [-9.5, -2, -9], scale: [4, 3, 3] },
  { seatId: 'D8', position: [-13.5, -2, -9], scale: [4, 3, 3] },
  { seatId: 'D9', position: [-17.5, -2, -9], scale: [4, 3, 3] },
  { seatId: 'D10', position: [-21.5, -2, -9], scale: [4, 3, 3] },

  //row E
  { seatId: 'E1', position: [21.5, 0, -4], scale: [4, 3, 3] },
  { seatId: 'E2', position: [17.5, 0, -4], scale: [4, 3, 3] },
  { seatId: 'E3', position: [13.5, 0, -4], scale: [4, 3, 3] },
  { seatId: 'E4', position: [9.5, 0, -4], scale: [4, 3, 3] },
  { seatId: 'E5', position: [5.5, 0, -4], scale: [4, 3, 3] },
  
  { seatId: 'E6', position: [-5.5, 0, -4], scale: [4, 3, 3] },
  { seatId: 'E7', position: [-9.5, 0, -4], scale: [4, 3, 3] },
  { seatId: 'E8', position: [-13.5, 0, -4], scale: [4, 3, 3] },
  { seatId: 'E9', position: [-17.5, 0, -4], scale: [4, 3, 3] },
  { seatId: 'E10', position: [-21.5, 0, -4], scale: [4, 3, 3] },
];
