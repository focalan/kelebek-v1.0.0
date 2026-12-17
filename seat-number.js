// Stable, room-local public seat number; side 0/1 is internal and faces the board.
export const seatNumber=(deskNumber,side)=>2*deskNumber-1+side;
export const seatPair=deskNumber=>[seatNumber(deskNumber,0),seatNumber(deskNumber,1)];
