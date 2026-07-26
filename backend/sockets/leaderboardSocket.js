/**
 * Socket.IO Real-Time Leaderboard Event Hub
 */
let ioInstance = null;

export const registerLeaderboardSocketHandlers = (io, socket) => {
  ioInstance = io;

  socket.on('leaderboard:subscribe', ({ type = 'Global' }) => {
    socket.join(`leaderboard:${type.toLowerCase()}`);
    console.log(`📊 Socket ${socket.id} subscribed to leaderboard:${type.toLowerCase()}`);
  });

  socket.on('leaderboard:unsubscribe', ({ type = 'Global' }) => {
    socket.leave(`leaderboard:${type.toLowerCase()}`);
  });
};

export const broadcastLeaderboardUpdate = (type = 'Global', updateData = {}) => {
  if (ioInstance) {
    ioInstance.to(`leaderboard:${type.toLowerCase()}`).emit('leaderboard:update', {
      type,
      timestamp: new Date(),
      ...updateData,
    });
  }
};

export const notifyPlayerRankChanged = (playerId, newRankPosition, type = 'Global') => {
  if (ioInstance) {
    ioInstance.emit('player:rankChanged', {
      playerId,
      type,
      rankPosition: newRankPosition,
      timestamp: new Date(),
    });
  }
};

export default {
  registerLeaderboardSocketHandlers,
  broadcastLeaderboardUpdate,
  notifyPlayerRankChanged,
};
