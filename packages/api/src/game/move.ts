import { Piece } from "./piece";

export class Move {
  from: number;
  to: number;
  promotion: Piece | null;

  constructor(from: number, to: number, promotion: Piece | null = null) {
    this.from = from;
    this.to = to;
    this.promotion = promotion;  
  }
}