import { Chess } from 'chess.js';

// Basic piece values for material calculation
const PIECE_VALUES = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 0
};

/**
 * Returns a simple evaluation score: positive means white is better, negative means black is better.
 */
export function evaluatePosition(game) {
  if (game.isCheckmate()) {
    return game.turn() === 'w' ? -9999 : 9999;
  }
  if (game.isDraw() || game.isStalemate()) {
    return 0;
  }

  let score = 0;
  const board = game.board();

  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const piece = board[i][j];
      if (piece) {
        const val = PIECE_VALUES[piece.type];
        if (piece.color === 'w') {
          score += val;
        } else {
          score -= val;
        }
      }
    }
  }

  return score;
}

/**
 * Calculates if any pieces of the specified color are under attack by the opponent.
 * Returns an array of threats.
 */
export function findThreats(game, colorToDefend) {
  const threats = [];
  
  if (game.inCheck() && game.turn() === colorToDefend) {
     threats.push({
        type: 'check',
        message: 'Your king is in check! You must respond immediately.'
     });
     return threats;
  }

  const opponentColor = colorToDefend === 'w' ? 'b' : 'w';
  
  // To find if our pieces are under attack, we simulate all opponent moves.
  // Wait, if it's our turn, game.turn() is colorToDefend. We can't generate opponent moves directly easily without changing turn.
  // Workaround: We look at all our pieces, and see if they are 'attacked' by any opponent piece.
  // chess.js (0.12.x or 1.0.0-beta) has an `isAttacked` method sometimes, or we can use the FEN.
  // The simplest way to find what is attacking what is to create a copy, flip the turn, and see all pseudo-legal captures.
  
  const fenParts = game.fen().split(' ');
  fenParts[1] = opponentColor; // Flip turn
  fenParts[3] = '-'; // clear en-passant to avoid pseudo-legal issues
  const flippedFen = fenParts.join(' ');
  
  try {
    const testGame = new Chess(flippedFen);
    const moves = testGame.moves({ verbose: true });
    
    for (const move of moves) {
      if (move.flags.includes('c')) {
         // It's a capture
         // E.g., opponent piece at move.from captures our piece at move.to
         const targetPiece = game.get(move.to);
         if (targetPiece && targetPiece.color === colorToDefend) {
           threats.push({
              source: move.from,
              target: move.to,
              attackerType: move.piece,
              victimType: targetPiece.type,
              valueLost: PIECE_VALUES[targetPiece.type],
              message: `Your ${getPieceName(targetPiece.type)} on ${move.to} is attacked by their ${getPieceName(move.piece)}.`
           });
         }
      }
    }
  } catch (e) {
     console.error("Error evaluating threats:", e);
  }

  // Sort by highest value piece under attack
  return threats.sort((a, b) => (b.valueLost || 0) - (a.valueLost || 0));
}

/**
 * Finds a decent move using a 1-depth evaluation.
 * Returns the best move object and a reasoning string.
 */
export function getBestMove(game) {
  const moves = game.moves({ verbose: true });
  if (moves.length === 0) return null;

  let bestMove = null;
  let bestScore = game.turn() === 'w' ? -Infinity : Infinity;
  let isWhite = game.turn() === 'w';

  // Fallback
  bestMove = moves[Math.floor(Math.random() * moves.length)];
  let reason = "This is a solid developing move.";

  for (const move of moves) {
    const testGame = new Chess(game.fen());
    testGame.move(move.san);
    const score = evaluatePosition(testGame);

    if (isWhite) {
      if (score > bestScore) {
        bestScore = score;
        bestMove = move;
      }
    } else {
      if (score < bestScore) {
        bestScore = score;
        bestMove = move;
      }
    }
  }

  // Generate a basic explanation based on the chosen move
  if (bestMove.flags.includes('c')) {
      reason = `Capturing on ${bestMove.to} wins material or trades favorably.`;
  } else if (bestMove.san.includes('+')) {
      reason = `This checks the opponent's King, forcing a response.`;
  } else if (bestMove.piece === 'p') {
      reason = `Moving the pawn to ${bestMove.to} controls space.`;
  } else if (bestMove.san.includes('O-O')) {
      reason = `Castling gets your King to safety and activates the rook.`;
  } else {
      reason = `Moving the ${getPieceName(bestMove.piece)} to ${bestMove.to} improves its position.`;
  }

  return { move: bestMove, reason };
}

function getPieceName(char) {
  const map = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
  return map[char] || char;
}
