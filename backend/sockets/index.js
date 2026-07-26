import { Server } from 'socket.io';
import corsOptions from '../config/cors.js';
import registerBattleSocketHandlers from './battleSocket.js';
import { registerLeaderboardSocketHandlers } from './leaderboardSocket.js';
import { registerAchievementSocketHandlers } from './achievementSocket.js';
import { registerDailyChallengeSocketHandlers } from './dailyChallengeSocket.js';
import { registerNotificationSocketHandlers } from './notificationSocket.js';
import registerMultiplayerSocketHandlers from './multiplayerSocket.js';

let io = null;

export const initSocket = (server) => {
  io = new Server(server, {
    cors: corsOptions,
    pingTimeout: 60000,
  });

  // Register /battle Namespace
  registerMultiplayerSocketHandlers(io);

  io.on('connection', (socket) => {
    console.log(`🔌 New Socket Connection established: ${socket.id}`);

    // Register Battle, Leaderboard, Achievement, Daily Challenge & Notification Handlers
    registerBattleSocketHandlers(io, socket);
    registerLeaderboardSocketHandlers(io, socket);
    registerAchievementSocketHandlers(io, socket);
    registerDailyChallengeSocketHandlers(io, socket);
    registerNotificationSocketHandlers(io, socket);

    socket.on('disconnect', (reason) => {
      console.log(`🔌 Socket Disconnected (${socket.id}): ${reason}`);
    });
  });

  console.log('⚡ Socket.IO initialized successfully');
  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error('Socket.IO has not been initialized yet!');
  }
  return io;
};

export default { initSocket, getIO };
