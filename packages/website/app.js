// Import CSS - Vite will handle these imports correctly
import './styles.css';

// jQuery and chessboard.js are now loaded via script tags in index.html
// They're available as window.jQuery and window.ChessBoard

// Import chess.js (ES module - works great with Vite)
import { Chess } from 'chess.js';

// Initialize everything when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

function init() {
  // Initialize chess.js
  const game = new Chess();

  // Initialize the chess board
  // jQuery and ChessBoard are loaded via script tags, so they should be available
  if (typeof window.ChessBoard !== 'undefined') {
    window.board = window.ChessBoard('board', {
      position: 'start',
      // Configure piece images - using local images from public directory
      // Vite serves files from public/ at the root path
      pieceTheme: '/img/chesspieces/{piece}.png'
    });
  } else {
    console.error('ChessBoard is not available. Make sure jQuery and chessboard.js are loaded.');
  }
}