/**
 * Socket.IO Real-Time Daily Challenges Event Hub
 */
let ioInstance = null;

export const registerDailyChallengeSocketHandlers = (io, socket) => {
  ioInstance = io;

  socket.on('dailyChallenge:subscribe', ({ userId }) => {
    socket.join(`user:${userId}`);
  });
};

export const notifyDailyChallengeAssigned = (userId, challenges) => {
  if (ioInstance) {
    ioInstance.to(`user:${userId}`).emit('dailyChallenge:assigned', {
      count: challenges.length,
      challenges,
      timestamp: new Date(),
    });
  }
};

export const notifyDailyChallengeProgress = (userId, challengeId, progress, target) => {
  if (ioInstance) {
    ioInstance.to(`user:${userId}`).emit('dailyChallenge:progress', {
      challengeId,
      progress,
      target,
      percentage: Math.min(100, Math.round((progress / target) * 100)),
      timestamp: new Date(),
    });
  }
};

export const notifyDailyChallengeCompleted = (userId, challengeId) => {
  if (ioInstance) {
    ioInstance.to(`user:${userId}`).emit('dailyChallenge:completed', {
      challengeId,
      timestamp: new Date(),
    });
  }
};

export const notifyDailyChallengeClaimed = (userId, challengeId, rewards) => {
  if (ioInstance) {
    ioInstance.to(`user:${userId}`).emit('dailyChallenge:claimed', {
      challengeId,
      rewards,
      timestamp: new Date(),
    });
  }
};

export default {
  registerDailyChallengeSocketHandlers,
  notifyDailyChallengeAssigned,
  notifyDailyChallengeProgress,
  notifyDailyChallengeCompleted,
  notifyDailyChallengeClaimed,
};
