/**
 * Production-Ready Admin Service
 * Handles: Dashboard, User Management, Ban/Unban, Suspend, Reset, Promote/Demote,
 * Battle Monitoring, Match Termination, Content Management, Audit Logging
 */
import User from '../models/User.js';
import Battle from '../models/Battle.js';
import AdminLog from '../models/AdminLog.js';
import Achievement from '../models/Achievement.js';
import DailyChallenge from '../models/DailyChallenge.js';
import Notification from '../models/Notification.js';
import MultiplayerMatch from '../models/MultiplayerMatch.js';
import Leaderboard from '../models/Leaderboard.js';
import { getHealthMetrics } from './healthService.js';
import { getAIMetrics } from './ai/aiMetrics.js';
import { getMultiplayerMetrics } from './multiplayerAnalytics.js';
import { getNotificationMetrics } from './notificationAnalytics.js';
import { getAnalyticsSnapshot } from './analyticsService.js';
import { clearCache } from './cacheService.js';
import ApiError from '../utils/ApiError.js';
import STATUS_CODES from '../constants/statusCodes.js';
import logger from '../config/logger.js';

// ──────────────────────────── Audit Logger ────────────────────────────
const logAdminAction = async ({ adminId, action, target, metadata = {}, ipAddress }) => {
  try {
    await AdminLog.create({ adminId, action, target, metadata, ipAddress });
  } catch (err) {
    logger.error('Failed to log admin action', { action, target, error: err.message });
  }
};

// ──────────────────────────── Dashboard ────────────────────────────
export const getDashboard = async () => {
  const [
    userCount, battleCount, activeUsers, completedBattles,
    achievementCount, challengeCount, notificationCount,
    activeMatches,
  ] = await Promise.all([
    User.countDocuments(),
    Battle.countDocuments(),
    User.countDocuments({ updatedAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } }),
    Battle.countDocuments({ status: 'Completed' }),
    Achievement.countDocuments(),
    DailyChallenge.countDocuments({ isActive: true }),
    Notification.countDocuments(),
    MultiplayerMatch.countDocuments({ status: 'IN_PROGRESS' }),
  ]);

  const aiMetrics = getAIMetrics();
  const multiplayerMetrics = getMultiplayerMetrics();
  const notificationMetrics = getNotificationMetrics();

  return {
    users: { total: userCount, activeToday: activeUsers },
    battles: { total: battleCount, completed: completedBattles },
    achievements: achievementCount,
    dailyChallenges: challengeCount,
    notifications: notificationCount,
    multiplayer: { activeMatches },
    aiMetrics,
    multiplayerMetrics,
    notificationMetrics,
  };
};

// ──────────────────────────── User Management ────────────────────────────
export const getUsers = async (query = {}) => {
  const { page = 1, limit = 50, search, role, sort = '-createdAt' } = query;
  const filter = {};
  if (search) {
    filter.$or = [
      { username: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }
  if (role) filter.role = role;

  const skip = (page - 1) * limit;
  const [users, total] = await Promise.all([
    User.find(filter, '-password -refreshToken').sort(sort).skip(skip).limit(Number(limit)),
    User.countDocuments(filter),
  ]);

  return { users, total, page: Number(page), pages: Math.ceil(total / limit) };
};

// ──────────────────────────── Battle Monitoring ────────────────────────────
export const getBattles = async (query = {}) => {
  const { page = 1, limit = 50, status, sort = '-createdAt' } = query;
  const filter = {};
  if (status) filter.status = status;

  const skip = (page - 1) * limit;
  const [battles, total] = await Promise.all([
    Battle.find(filter).sort(sort).skip(skip).limit(Number(limit)),
    Battle.countDocuments(filter),
  ]);

  return { battles, total, page: Number(page), pages: Math.ceil(total / limit) };
};

// ──────────────────────────── System Overview ────────────────────────────
export const getSystemOverview = async () => {
  const health = getHealthMetrics();
  const analytics = await getAnalyticsSnapshot();
  return { health, analytics };
};

// ──────────────────────────── Ban / Unban / Suspend ────────────────────────────
export const banUser = async (userId, adminId, ipAddress) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(STATUS_CODES.NOT_FOUND, 'User not found');
  if (user.role === 'ADMIN') throw new ApiError(STATUS_CODES.FORBIDDEN, 'Cannot ban an admin user');

  user.isBanned = true;
  user.bannedAt = new Date();
  await user.save();

  await logAdminAction({ adminId, action: 'BAN_USER', target: userId, metadata: { username: user.username }, ipAddress });
  logger.info(`Admin ${adminId} banned user ${userId}`);
  return user;
};

export const unbanUser = async (userId, adminId, ipAddress) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(STATUS_CODES.NOT_FOUND, 'User not found');

  user.isBanned = false;
  user.bannedAt = null;
  await user.save();

  await logAdminAction({ adminId, action: 'UNBAN_USER', target: userId, metadata: { username: user.username }, ipAddress });
  logger.info(`Admin ${adminId} unbanned user ${userId}`);
  return user;
};

// ──────────────────────────── Reset User Progress ────────────────────────────
export const resetUserProgress = async (userId, adminId, ipAddress) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(STATUS_CODES.NOT_FOUND, 'User not found');

  const previousStats = { xp: user.xp, level: user.level, wins: user.wins, rank: user.rank };

  Object.assign(user, {
    xp: 0, coins: 100, wins: 0, losses: 0, draws: 0,
    currentStreak: 0, highestStreak: 0, longestCombo: 0,
    totalBattles: 0, totalMatches: 0, rankedMatches: 0,
    aiMatches: 0, multiplayerMatches: 0, winRate: 0,
    averageAccuracy: 0, averageResponseTime: 0, highestScore: 0,
    totalQuestionsSolved: 0, totalQuestionsSkipped: 0, totalHintsUsed: 0,
    rank: 'Bronze', level: 1, battleHistory: [], achievements: [], badges: [],
  });
  await user.save();
  clearCache();

  await logAdminAction({ adminId, action: 'RESET_USER_PROGRESS', target: userId, metadata: { previousStats }, ipAddress });
  logger.info(`Admin ${adminId} reset progress for user ${userId}`);
  return user;
};

// ──────────────────────────── Promote / Demote ────────────────────────────
export const promoteUser = async (userId, adminId, ipAddress) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(STATUS_CODES.NOT_FOUND, 'User not found');
  if (user.role === 'ADMIN') throw new ApiError(STATUS_CODES.CONFLICT, 'User is already an admin');

  user.role = 'ADMIN';
  await user.save();

  await logAdminAction({ adminId, action: 'PROMOTE_USER', target: userId, metadata: { newRole: 'ADMIN' }, ipAddress });
  logger.info(`Admin ${adminId} promoted user ${userId} to ADMIN`);
  return user;
};

export const demoteUser = async (userId, adminId, ipAddress) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(STATUS_CODES.NOT_FOUND, 'User not found');
  if (user.role === 'USER') throw new ApiError(STATUS_CODES.CONFLICT, 'User is already a regular user');

  user.role = 'USER';
  await user.save();

  await logAdminAction({ adminId, action: 'DEMOTE_USER', target: userId, metadata: { newRole: 'USER' }, ipAddress });
  logger.info(`Admin ${adminId} demoted user ${userId} to USER`);
  return user;
};

// ──────────────────────────── Match Termination ────────────────────────────
export const terminateMatch = async (matchId, adminId, ipAddress) => {
  const match = await MultiplayerMatch.findOne({ matchId });
  if (!match) throw new ApiError(STATUS_CODES.NOT_FOUND, 'Match not found');

  match.status = 'CANCELLED';
  match.finishedAt = new Date();
  await match.save();

  await logAdminAction({ adminId, action: 'TERMINATE_MATCH', target: matchId, ipAddress });
  logger.info(`Admin ${adminId} terminated match ${matchId}`);
  return match;
};

// ──────────────────────────── Admin Logs ────────────────────────────
export const getAdminLogs = async (query = {}) => {
  const { page = 1, limit = 50, action, adminId } = query;
  const filter = {};
  if (action) filter.action = action;
  if (adminId) filter.adminId = adminId;

  const skip = (page - 1) * limit;
  const [logs, total] = await Promise.all([
    AdminLog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('adminId', 'username email'),
    AdminLog.countDocuments(filter),
  ]);

  return { logs, total, page: Number(page), pages: Math.ceil(total / limit) };
};

export default {
  getDashboard,
  getUsers,
  getBattles,
  getSystemOverview,
  banUser,
  unbanUser,
  resetUserProgress,
  promoteUser,
  demoteUser,
  terminateMatch,
  getAdminLogs,
};
