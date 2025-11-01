export default {
  // Optimize dependencies
  optimizeDeps: {
    include: ['chess.js', 'jquery'],
    // Don't optimize chessboard.js - it needs jQuery to be available immediately
    exclude: ['@chrisoakman/chessboardjs'],
  },
  // Configure how Vite handles certain dependencies
  build: {
    rollupOptions: {
      output: {
        // Ensure UMD libraries are handled correctly
        globals: {
          'chess.js': 'Chess',
          'jquery': 'jQuery'
        }
      }
    }
  },
  // Ensure proper resolution
  resolve: {
    dedupe: ['jquery'],
  }
};

