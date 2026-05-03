import { Chess } from 'chess.js';

export type AIStyle = 'magnus' | 'kasparov' | 'fischer' | 'tal';

const PIECE_VALUES = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

// Simplified evaluation function tailored for the Ninja characters
export function evaluateBoard(game: Chess, style: AIStyle): number {
  if (game.isCheckmate()) {
    return game.turn() === 'w' ? -99999 : 99999;
  }
  if (game.isDraw() || game.isStalemate() || game.isThreefoldRepetition()) {
    return 0;
  }

  let score = 0;
  const board = game.board();

  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const piece = board[i][j];
      if (piece) {
        let val = PIECE_VALUES[piece.type as keyof typeof PIECE_VALUES];
        
        if (style === 'magnus') {
          // Positional: bonus for pawns and knights in center
          if (piece.type === 'p' && i > 2 && i < 5) val += 10;
        } else if (style === 'fischer') {
          // Center control:
          if ((i === 3 || i === 4) && (j === 3 || j === 4)) val += 20;
        } else if (style === 'kasparov') {
          // Aggressive: slightly overvalues queen and rook
          if (piece.type === 'q') val += 50;
        } else if (style === 'tal') {
          // Chaos: Random slight variations to encourage sacrifices
          val += Math.floor(Math.random() * 30 - 15);
        }

        score += piece.color === 'w' ? val : -val;
      }
    }
  }

  // Kasparov and Tal love checks and attacks
  if (game.inCheck()) {
    const checkBonus = style === 'tal' ? 50 : (style === 'kasparov' ? 30 : 10);
    score += game.turn() === 'w' ? -checkBonus : checkBonus; 
  }

  return score;
}

export function getBestMove(game: Chess, style: AIStyle, depth: number = 2): string | null {
  const moves = game.moves();
  if (moves.length === 0) return null;

  let bestMove = null;
  let bestValue = game.turn() === 'w' ? -Infinity : Infinity;

  // Sorting moves to improve alpha-beta pruning efficiency
  moves.sort((a, b) => {
    return a.includes('x') ? -1 : 1; // Prioritize captures
  });

  for (const move of moves) {
    game.move(move);
    const boardValue = minimax(game, depth - 1, -Infinity, Infinity, game.turn() === 'w', style);
    game.undo();

    if (game.turn() === 'w') {
      if (boardValue > bestValue) {
        bestValue = boardValue;
        bestMove = move;
      }
    } else {
      if (boardValue < bestValue) {
        bestValue = boardValue;
        bestMove = move;
      }
    }
  }

  return bestMove || moves[Math.floor(Math.random() * moves.length)];
}

function minimax(game: Chess, depth: number, alpha: number, beta: number, isMaximizingPlayer: boolean, style: AIStyle): number {
  if (depth === 0 || game.isGameOver()) {
    return evaluateBoard(game, style);
  }

  const moves = game.moves();
  moves.sort((a, b) => (a.includes('x') ? -1 : 1));

  if (isMaximizingPlayer) {
    let bestVal = -Infinity;
    for (let i = 0; i < moves.length; i++) {
      game.move(moves[i]);
      bestVal = Math.max(bestVal, minimax(game, depth - 1, alpha, beta, !isMaximizingPlayer, style));
      game.undo();
      alpha = Math.max(alpha, bestVal);
      if (beta <= alpha) break;
    }
    return bestVal;
  } else {
    let bestVal = Infinity;
    for (let i = 0; i < moves.length; i++) {
      game.move(moves[i]);
      bestVal = Math.min(bestVal, minimax(game, depth - 1, alpha, beta, !isMaximizingPlayer, style));
      game.undo();
      beta = Math.min(beta, bestVal);
      if (beta <= alpha) break;
    }
    return bestVal;
  }
}
