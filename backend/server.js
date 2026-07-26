import http from 'http';
import app from './app.js';
import connectDB from './config/database.js';
import env from './config/env.js';
import { initSocket } from './sockets/index.js';
import logger from './config/logger.js';
import { scheduleDailyJob } from './services/schedulerService.js';

// Create HTTP Server
const server = http.createServer(app);

// Initialize Socket.IO Server
initSocket(server);

// Register background job placeholders for the production architecture
scheduleDailyJob('daily-challenges-reset', '0 0 * * *', async () => {
  const { generateDailyChallenges } = await import('./services/dailyChallengeService.js');
  await generateDailyChallenges();
});

// Bootstrapper Function
const startServer = async () => {
  try {
    // 1. Connect to MongoDB (best effort; continue if unavailable)
    const dbConnected = await connectDB();

    // 2. Start HTTP & Socket.IO Listener
    server.listen(env.PORT, () => {
      logger.info(`Backend listening on port ${env.PORT}`);
      console.log(`
      =======================================================
      🎮 CODE ARENA BACKEND SERVER RUNNING
      =======================================================
      📡 Environment  : ${env.NODE_ENV}
      🌐 Server URL   : http://localhost:${env.PORT}
      📑 API Specs    : http://localhost:${env.PORT}/api-docs
      🩺 Health Check : http://localhost:${env.PORT}/api/v1/health
      🗄️  Database     : ${dbConnected ? 'connected' : 'unavailable'}
      =======================================================
      `);
    });
  } catch (error) {
    logger.error('Failed to start backend server:', error);
    server.listen(env.PORT, () => {
      logger.warn('Backend started in fallback mode after startup error.');
    });
  }
};

// Graceful Shutdown Handlers
const shutdownGracefully = (signal) => {
  console.log(`\n🛑 Received ${signal}. Shutting down HTTP server gracefully...`);
  server.close(() => {
    console.log('🏁 HTTP server closed. Process exiting.');
    process.exit(0);
  });
};

process.on('SIGTERM', () => shutdownGracefully('SIGTERM'));
process.on('SIGINT', () => shutdownGracefully('SIGINT'));

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', { promise, reason });
});

process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception thrown:', error);
  process.exit(1);
});

startServer();
