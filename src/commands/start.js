/**
 * Matrix Pattern Start Command
 * Start the MCP server
 */

import { main as startServer } from '../index.js';

/**
 * Execute start command
 */
async function execute({ args, flags, cwd }) {
  try {
    console.log('Starting Matrix Pattern MCP Server...');
    
    // Set environment to indicate server mode
    process.env.CLI_MODE = 'false';
    
    // Start the MCP server
    await startServer();
    
  } catch (error) {
    console.error('Failed to start server:', error.message);
    if (process.env.NODE_ENV === 'development') {
      console.error(error.stack);
    }
    process.exit(1);
  }
}

export default { execute };