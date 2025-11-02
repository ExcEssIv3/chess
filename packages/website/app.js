import './styles.css';
import * as api from './src/api.js';

// Make game and board globally accessible
window.board = null;
let gameId = null; // Store the current game ID
let color = 'black';

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

function init() {
  // Initialize the chess board - already making it global
  if (typeof window.ChessBoard !== 'undefined') {
    window.board = window.ChessBoard('board', {
      draggable: true,
      pieceTheme: '/img/chesspieces/{piece}.png',
      onDragStart: onDragStart,
      onDrop: onDrop,
      onSnapEnd: onSnapEnd,
    });
  } else {
    console.error('ChessBoard is not available. Make sure jQuery and chessboard.js are loaded.');
    return;
  }

  // Connect the "New Game" button
  const newGameButton = document.getElementById('newGame');
  if (newGameButton) {
    newGameButton.addEventListener('click', startNewGame);
  }

  // Connect the "Switch Color" button
  const switchColorButton = document.getElementById('switchColor');
  if (switchColorButton) {
    switchColorButton.addEventListener('click', switchColor);
  }
}

async function startNewGame() {
  color = color === 'white' ? 'black' : 'white';
  
  try {
    // Example: Create a new game via API
    const result = await api.createGame();
    gameId = result.gameId;
    console.log('New game created:', gameId);
  } catch (error) {
    console.error('Failed to create game:', error);
    // Still reset the board locally even if API fails
  }
  
  // Reset the board to starting position
  if (window.board) {
    window.board.position('start');
    window.board.orientation(color);
  }
}

function switchColor() {
  color = color === 'white' ? 'black' : 'white';
  if (window.board) {
    window.board.orientation(color);
  }
}

function onDragStart(source, piece, position, orientation) {
  // return false if wrong color
  return true;
}

async function onDrop(source, target) {
  // Example: Validate and make move via API
  if (!gameId) {
    console.error('No game initialized');
    return false; // Snap back if no game
  }

  try {
    // First validate the move
    const validation = await api.validateMove(gameId, source, target);
    
    if (!validation.valid) {
      console.log('Invalid move');
      return false; // Snap back - invalid move
    }

    // If valid, make the move
    const result = await api.makeMove(gameId, source, target);
    console.log('Move made:', result);
    
    return true; // Accept the move
  } catch (error) {
    console.error('API error:', error);
    return false; // Snap back on error
  }
}

async function onSnapEnd() {
  // Example: Get updated game state from API after move
  if (gameId && window.board) {
    try {
      const result = await api.getGame(gameId);
      console.log('Game state:', result.game);
      
      // If your API returns a FEN position, you could update the board:
      // if (result.game.position) {
      //   window.board.position(result.game.position);
      // }
    } catch (error) {
      console.error('Failed to get game state:', error);
    }
  }
}