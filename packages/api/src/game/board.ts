import { v4 as uuidv4 } from 'uuid';
import { Piece, Color } from './piece';
import { Move } from './move';

export class ChessBoard {
  gameId: string;
  pieces: Array<Array<Piece>>;
  colors: Array<Array<Color>>;
  whiteToMove: boolean;
  enPassant: string | null;
  castling: number; // bitwise representation of castling rights, 0b1111 = 15 = KQkq
  halfmoveClock: number;
  fullmoveNumber: number;

  constructor() {
    this.gameId = uuidv4();

    // 8x8 array of pieces, 0 0 is A1
    this.pieces = [
      [Piece.ROOK, Piece.KNIGHT, Piece.BISHOP, Piece.QUEEN, Piece.KING, Piece.BISHOP, Piece.KNIGHT, Piece.ROOK],
      [Piece.PAWN, Piece.PAWN, Piece.PAWN, Piece.PAWN, Piece.PAWN, Piece.PAWN, Piece.PAWN, Piece.PAWN],
      [Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY],
      [Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY],
      [Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY],
      [Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY, Piece.EMPTY],
      [Piece.PAWN, Piece.PAWN, Piece.PAWN, Piece.PAWN, Piece.PAWN, Piece.PAWN, Piece.PAWN, Piece.PAWN],
      [Piece.ROOK, Piece.KNIGHT, Piece.BISHOP, Piece.QUEEN, Piece.KING, Piece.BISHOP, Piece.KNIGHT, Piece.ROOK],
    ];

    this.colors = [
      [Color.WHITE, Color.WHITE, Color.WHITE, Color.WHITE, Color.WHITE, Color.WHITE, Color.WHITE, Color.WHITE],
      [Color.WHITE, Color.WHITE, Color.WHITE, Color.WHITE, Color.WHITE, Color.WHITE, Color.WHITE, Color.WHITE],
      [Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY],
      [Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY],
      [Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY],
      [Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY, Color.EMPTY],
      [Color.BLACK, Color.BLACK, Color.BLACK, Color.BLACK, Color.BLACK, Color.BLACK, Color.BLACK, Color.BLACK],
      [Color.BLACK, Color.BLACK, Color.BLACK, Color.BLACK, Color.BLACK, Color.BLACK, Color.BLACK, Color.BLACK],
    ];

    this.whiteToMove = true;
    this.enPassant = null;
    this.castling = 0b1111; // 0b1111 = 15 = KQkq
    this.halfmoveClock = 0;
    this.fullmoveNumber = 1;
  }

  getFen(): string {
    let fen = '';

    for (let row = 0; row < 8; row++) {
      let emptyCount = 0;
      for (let col = 7; col >= 0; col--) {
        const piece = this.pieces[row][col];
        if (piece === Piece.EMPTY) {
          emptyCount++;
          continue;
        }
        if (emptyCount > 0) {
          fen += emptyCount;
          emptyCount = 0;
        }
        switch (piece) {
          case Piece.PAWN:
            fen += this.colors[row][col] === Color.WHITE ? 'P' : 'p';
            break;
          case Piece.ROOK:
            fen += this.colors[row][col] === Color.WHITE ? 'R' : 'r';
            break;
          case Piece.KNIGHT:
            fen += this.colors[row][col] === Color.WHITE ? 'N' : 'n';
            break;
          case Piece.BISHOP:
            fen += this.colors[row][col] === Color.WHITE ? 'B' : 'b';
            break;
          case Piece.QUEEN:
            fen += this.colors[row][col] === Color.WHITE ? 'Q' : 'q';
            break;
          case Piece.KING:
            fen += this.colors[row][col] === Color.WHITE ? 'K' : 'k';
            break;
        }
        if (emptyCount > 0) {
          fen += emptyCount;
          emptyCount = 0;
        }
      }
      if (row < 7) {
        fen += '/';
      }
    }

    fen += ` ${this.whiteToMove ? 'w' : 'b'} `;

    if (this.castling & 0b1000) {
      fen += 'K';
    }
    if (this.castling & 0b0100) {
      fen += 'Q';
    }
    if (this.castling & 0b0010) {
      fen += 'k';
    }
    if (this.castling & 0b0001) {
      fen += 'q';
    }

    fen += ` ${this.enPassant ? this.enPassant : '-'}`;

    fen += ` ${this.halfmoveClock} ${this.fullmoveNumber}`;

    return fen;
  }

  setFen(fen: string) {
    const parts = fen.split(' ');
    this.pieces = [];
    this.colors = [];
    let index = 0;
    for (let piece of parts[0]) {
      if (piece === '/') {
        continue;
      }
      if (!isNaN(parseInt(piece))) {
        index += parseInt(piece);
        continue;
      }
      const row = 7 - Math.floor(index / 8);
      const col = index % 8;
      switch (piece) {
        case 'P':
          this.pieces[row][col] = Piece.PAWN;
          this.colors[row][col] = Color.WHITE;
          break;
        case 'p':
          this.pieces[row][col] = Piece.PAWN;
          this.colors[row][col] = Color.BLACK;
          break;
        case 'R':
          this.pieces[row][col] = Piece.ROOK;
          this.colors[row][col] = Color.WHITE;
          break;
        case 'r':
          this.pieces[row][col] = Piece.ROOK;
          this.colors[row][col] = Color.BLACK;
          break;
        case 'N':
          this.pieces[row][col] = Piece.KNIGHT;
          this.colors[row][col] = Color.WHITE;
          break;
        case 'n':
          this.pieces[row][col] = Piece.KNIGHT;
          this.colors[row][col] = Color.BLACK;
          break;
        case 'B':
          this.pieces[row][col] = Piece.BISHOP;
          this.colors[row][col] = Color.WHITE;
          break;
        case 'b':
          this.pieces[row][col] = Piece.BISHOP;
          this.colors[row][col] = Color.BLACK;
          break;
        case 'Q':
          this.pieces[row][col] = Piece.QUEEN;
          this.colors[row][col] = Color.WHITE;
          break;
        case 'q':
          this.pieces[row][col] = Piece.QUEEN;
          this.colors[row][col] = Color.BLACK;
          break;
        case 'K':
          this.pieces[row][col] = Piece.KING;
          this.colors[row][col] = Color.WHITE;
          break;
        case 'k':
          this.pieces[row][col] = Piece.KING;
          this.colors[row][col] = Color.BLACK;
          break;
      }
      index++;
    }
    this.whiteToMove = parts[1] === 'w';
    this.castling = 0;
    if (parts[2].includes('K')) {
      this.castling += 0b1000;
    }
    if (parts[2].includes('Q')) {
      this.castling += 0b0100;
    }
    if (parts[2].includes('k')) {
      this.castling += 0b0010;
    }
    if (parts[2].includes('q')) {
      this.castling += 0b0001;
    }
    this.enPassant = parts[3] === '-' ? null : parts[2];
    this.halfmoveClock = parseInt(parts[4]);
    this.fullmoveNumber = parseInt(parts[5]);
  }

  makeMove(move: Move) {
    const fromRow = Math.floor(move.from / 8);
    const fromCol = move.from % 8;
    const toRow = Math.floor(move.to / 8);
    const toCol = move.to % 8;
    const fromPiece = this.pieces[fromRow][fromCol];
    const fromColor = this.colors[fromRow][fromCol];

    // En passant
    if (fromPiece === Piece.PAWN) {
      const left = this.getLeft(toRow, toCol);
      const right = this.getRight(toRow, toCol);
      if (
        (left.piece === Piece.PAWN &&
          left.color !== fromColor &&
          left.distance === 1) ||
        (right.piece === Piece.PAWN &&
          right.color !== fromColor &&
          right.distance === 1)
      ) {
        if (toRow === fromRow + 2) {
          this.enPassant = `${String.fromCharCode(fromCol + 97)}${toRow - 1}`;
        } else if (toRow === fromRow - 2) {
          this.enPassant = `${String.fromCharCode(fromCol + 97)}${toRow + 1}`;
        }
      }
    }

    // Castling
    if (fromPiece === Piece.KING) {
      if (fromColor === Color.WHITE) {
        this.castling &= ~0b1100;
      } else {
        this.castling &= ~0b0011;
      }
    } else if (fromPiece === Piece.ROOK) {
      if (fromRow === 0) {
        if (fromCol === 0) {
          this.castling &= ~0b0100;
        } else if (fromCol === 7) {
          this.castling &= ~0b1000;
        }
      } else {
        if (fromCol === 0) {
          this.castling &= ~0b0001;
        } else if (fromCol === 7) {
          this.castling &= ~0b0010;
        }
      }
    }
    if (toRow === 0) {
      if (toCol === 0) {
        this.castling &= ~0b0100;
      } else if (toCol === 7) {
        this.castling &= ~0b1000;
      }
    } else if (toRow === 7) {
      if (toCol === 0) {
        this.castling &= ~0b0001;
      } else if (toCol === 7) {
        this.castling &= ~0b0010;
      }
    }

    // Halfmove clock
    if (fromPiece === Piece.PAWN) {
      this.halfmoveClock = 0;
    } else if (this.pieces[toRow][toCol] !== Piece.EMPTY) {
      this.halfmoveClock = 0;
    } else {
      this.halfmoveClock++;
    }

    // Fullmove number
    if (!this.whiteToMove) {
      this.fullmoveNumber++;
    }

    // Make move
    this.pieces[toRow][toCol] = fromPiece;
    this.colors[toRow][toCol] = fromColor;
    this.pieces[fromRow][fromCol] = Piece.EMPTY;
    this.colors[fromRow][fromCol] = Color.EMPTY;
    this.whiteToMove = !this.whiteToMove;
  }

  getLeft(row: number, col: number): { color: Color, piece: Piece, distance: number } {
    return { color: Color.EMPTY, piece: Piece.EMPTY, distance: -1 };
  }

  getRight(row: number, col: number): { color: Color, piece: Piece, distance: number } {
    return { color: Color.EMPTY, piece: Piece.EMPTY, distance: -1 };
  }

  getUp(row: number, col: number): { color: Color, piece: Piece, distance: number } {
    return { color: Color.EMPTY, piece: Piece.EMPTY, distance: -1 };
  }

  getDown(row: number, col: number): { color: Color, piece: Piece, distance: number } {
    return { color: Color.EMPTY, piece: Piece.EMPTY, distance: -1 };
  }

  getLeftUp(row: number, col: number): { color: Color, piece: Piece, distance: number } {
    return { color: Color.EMPTY, piece: Piece.EMPTY, distance: -1 };
  }

  getLeftDown(row: number, col: number): { color: Color, piece: Piece, distance: number } {
    return { color: Color.EMPTY, piece: Piece.EMPTY, distance: -1 };
  }

  getRightUp(row: number, col: number): { color: Color, piece: Piece, distance: number } {
    return { color: Color.EMPTY, piece: Piece.EMPTY, distance: -1 };
  }

  getRightDown(row: number, col: number): { color: Color, piece: Piece, distance: number } {
    return { color: Color.EMPTY, piece: Piece.EMPTY, distance: -1 };
  }
}