/**
 * Production Analytics Service
 * Aggregates DAU/MAU, Battle stats, AI metrics, Multiplayer stats,
 * Achievements, Daily Challenges, Leaderboards, Notifications, and Socket metrics.
 */
import User from '../models/User.js';
import Battle from '../models/Battle.js';
import Achievement from '../models/Achievement.js';
import DailyChallenge from '../models/DailyChallenge.js';
import UserDailyChallenge from '../models/UserDailyChallenge.js';
import Leaderboard from '../models/Leaderboard.js';
import Notification from '../models/Notification.js';
import MultiplayerMatch from '../models/MultiplayerMatch.js';
import RewardHistory from '../models/RewardHistory.js';
import { getAIMetrics } from './ai/aiMetrics.js';
import { getMultiplayerMetrics } from './multiplayerAnalytics.js';
import { getNotificationMetrics } from './notificationAnalytics.js';
import { getCacheEntry, setCacheEntry } from './cacheService.js';
import logger from '../config/logger.js';

const ANALYTICS_CACHE_KEY = 'analytics:snapshot';
const ANALYTICS_CACHE_TTL = 120; // 2 minutes

/**
 * Build comprehensive analytics snapshot from all data sources
 */
const buildAnalyticsSnapshot = async () => {
  const now = new Date();
  const dayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const [
    totalUsers, dailyActiveUsers, monthlyActiveUsers,
    totalBattles, completedBattles, activeBattles,
    totalAchievements, unlockedAchievements,
    activeChallenges, completedChallenges,
    leaderboardEntries,
    totalNotifications, unreadNotifications,
    totalMatches, activeMultiplayerMatches,
    totalRewards,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ updatedAt: { $gte: dayAgo } }),
    User.countDocuments({ updatedAt: { $gte: monthAgo } }),
    Battle.countDocuments(),
    Battle.countDocuments({ status: 'Completed' }),
    Battle.countDocuments({ status: 'Active' }),
    Achievement.countDocuments(),
    RewardHistory.countDocuments(),
    DailyChallenge.countDocuments({ isActive: true }),
    UserDailyChallenge.countDocuments({ completed: true }),
    Leaderboard.countDocuments(),
    Notification.countDocuments({ deletedAt: null }),
    Notification.countDocuments({ isRead: false, deletedAt: null }),
    MultiplayerMatch.countDocuments(),
    MultiplayerMatch.countDocuments({ status: 'IN_PROGRESS' }),
    RewardHistory.countDocuments(),
  ]);

  const battleCompletionRate = totalBattles > 0 ? (completedBattles / totalBattles) * 100 : 0;

  // Compute average battle duration from completed battles
  const avgDurationResult = await Battle.aggregate([
    { $match: { status: 'Completed', totalTime: { $gt: 0 } } },
    { $group: { _id: null, avgDuration: { $avg: '$totalTime' } } },
  ]);
  const avgBattleDuration = avgDurationResult.length > 0 ? Math.round(avgDurationResult[0].avgDuration) : 0;

  const aiMetrics = getAIMetrics();
  const multiplayerMetrics = getMultiplayerMetrics();
  const notificationMetrics = getNotificationMetrics();

  return {
    generatedAt: now.toISOString(),
    users: {
      totalRegistrations: totalUsers,
      dailyActiveUsers,
      monthlyActiveUsers,
    },
    battles: {
      total: totalBattles,
      completed: completedBattles,
      active: activeBattles,
      averageDurationSeconds: avgBattleDuration,
      completionRate: `${battleCompletionRate.toFixed(1)}%`,
    },
    geminiAI: {
      totalRequests: aiMetrics.totalRequests,
      successfulRequests: aiMetrics.successfulRequests,
      failedRequests: aiMetrics.failedRequests,
      cacheHitRate: aiMetrics.cacheHitRate,
      fallbackRate: aiMetrics.fallbackRate,
      averageResponseTimeMs: aiMetrics.averageResponseTimeMs,
    },
    multiplayer: {
      totalMatches,
      activeMatches: activeMultiplayerMatches,
      disconnects: multiplayerMetrics.disconnects,
      reconnects: multiplayerMetrics.reconnects,
      reconnectSuccessRate: multiplayerMetrics.reconnectSuccessRate,
    },
    achievements: {
      totalDefinitions: totalAchievements,
      totalUnlocked: unlockedAchievements,
    },
    dailyChallenges: {
      activeChallenges,
      completedByPlayers: completedChallenges,
    },
    leaderboards: {
      totalEntries: leaderboardEntries,
    },
    notifications: {
      total: totalNotifications,
      unread: unreadNotifications,
      sent: notificationMetrics.totalCreated,
      read: notificationMetrics.totalRead,
      readRate: notificationMetrics.readRate,
    },
    rewards: {
      totalDistributed: totalRewards,
    },
  };
};

/**
 * Get cached analytics or build fresh snapshot
 */
export const getAnalyticsSnapshot = async () => {
  const cached = getCacheEntry(ANALYTICS_CACHE_KEY);
  if (cached) return cached;

  try {
    const snapshot = await buildAnalyticsSnapshot();
    setCacheEntry(ANALYTICS_CACHE_KEY, snapshot, ANALYTICS_CACHE_TTL);
    return snapshot;
  } catch (error) {
    logger.error('Failed to build analytics snapshot', { error: error.message });
    return { error: 'Analytics temporarily unavailable' };
  }
};

export default {
  getAnalyticsSnapshot,
};
