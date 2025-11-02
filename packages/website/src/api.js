// API client for communicating with the chess engine API
const API_BASE_URL = 'http://localhost:3001/api/chess';

/**
 * Make a REST API request
 * @param {string} endpoint - API endpoint (e.g., '/games/123/validate')
 * @param {string} method - HTTP method (GET, POST, etc.)
 * @param {object} body - Request body (optional)
 * @returns {Promise} Response data
 */
async function apiRequest(endpoint, method = 'GET', body = null) {
  const url = `${API_BASE_URL}${endpoint}`;
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (body && (method === 'POST' || method === 'PUT')) {
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}

// Example API functions for chess operations

/**
 * Initialize a new game
 */
export async function createGame() {
  return apiRequest('/games', 'POST');
}

/**
 * Get game state
 */
export async function getGame(gameId) {
  return apiRequest(`/games/${gameId}`, 'GET');
}

/**
 * Validate a move
 */
export async function validateMove(gameId, from, to) {
  return apiRequest(`/games/${gameId}/validate`, 'POST', { from, to });
}

/**
 * Make a move
 */
export async function makeMove(gameId, from, to, promotion = null) {
  return apiRequest(`/games/${gameId}/move`, 'POST', { from, to, promotion });
}

/**
 * Get bot move
 */
export async function getBotMove(gameId) {
  return apiRequest(`/games/${gameId}/bot-move`, 'POST');
}

/**
 * Reset game
 */
export async function resetGame(gameId) {
  return apiRequest(`/games/${gameId}/reset`, 'POST');
}

