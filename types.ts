
export type PlayerColor = 'red' | 'green' | 'yellow' | 'blue';

export type PieceState = 'base' | 'active' | 'home' | 'finished';

export interface Piece {
  id: number;
  color: PlayerColor;
  state: PieceState;
  position: number; 
}

export interface Player {
  color: PlayerColor;
  pieces: Piece[];
}

export type GamePhase = 'setup' | 'rolling' | 'moving' | 'finished';

export interface Cell {
    type: 'base' | 'path' | 'home-path' | 'home-entry' | 'home' | 'none';
    color?: PlayerColor;
    isSafe?: boolean;
}

export interface PlayerStats {
  gamesWon: number;
  piecesCaptured: number;
  piecesSentHome: number;
}
