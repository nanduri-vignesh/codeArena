/**
 * Socket.IO Real-Time Achievements & Rewards Event Hub
 */
let ioInstance = null;

export const registerAchievementSocketHandlers = (io, socket) => {
  ioInstance = io;

  socket.on('achievement:subscribe', ({ userId }) => {
    socket.join(`user:${userId}`);
  });
};

export const notifyAchievementProgress = (userId, achievementId, current, target) => {
  if (ioInstance) {
    ioInstance.to(`user:${userId}`).emit('achievement:progress', {
      achievementId,
      current,
      target,
      progressPercentage: Math.min(100, Math.round((current / target) * 100)),
      timestamp: new Date(),
    });
  }
};

export const notifyAchievementUnlocked = (userId, achievement) => {
  if (ioInstance) {
    ioInstance.to(`user:${userId}`).emit('achievement:unlocked', {
      achievementId: achievement.achievementId,
      name: achievement.name,
      description: achievement.description,
      rarity: achievement.rarity,
      rewards: {
        xp: achievement.rewardXP,
        coins: achievement.rewardCoins,
        badge: achievement.rewardBadge,
        title: achievement.rewardTitle,
      },
      timestamp: new Date(),
    });
  }
};

export const notifyRewardGranted = (userId, rewardType, value) => {
  if (ioInstance) {
    ioInstance.to(`user:${userId}`).emit('reward:granted', {
      rewardType,
      value,
      timestamp: new Date(),
    });
  }
};

export default {
  registerAchievementSocketHandlers,
  notifyAchievementProgress,
  notifyAchievementUnlocked,
  notifyRewardGranted,
};
