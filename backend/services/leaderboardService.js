import mongoose from 'mongoose';
import Leaderboard from '../models/Leaderboard.js';
import User from '../models/User.js';
import ApiError from '../utils/ApiError.js';
import STATUS_CODES from '../constants/statusCodes.js';
import { broadcastLeaderboardUpdate, notifyPlayerRankChanged } from '../sockets/leaderboardSocket.js';

// In-Memory Leaderboard Query Cache
const leaderboardCache = new Map();
const CACHE_TTL_MS = 60 * 1000; // 1 minute TTL

export const clearLeaderboardCache = () => {
  leaderboardCache.clear();
};

/**
 * Maps query sort fields to database schema fields
 */
const resolveSortField = (sort = 'xp') => {
  switch (sort.toLowerCase()) {
    case 'wins':
      return 'wins';
    case 'winrate':
      return 'winRate';
    case 'highestscore':
    case 'score':
      return 'highestScore';
    case 'longestcombo':
    case 'combo':
      return 'longestCombo';
    case 'accuracy':
    case 'averageaccuracy':
      return 'averageAccuracy';
    case 'xp':
    default:
      return 'xp';
  }
};

/**
 * GET Leaderboard Data Service
 */
export const getLeaderboard = async ({
  type = 'Global',
  page = 1,
  limit = 20,
  sort = 'xp',
  order = 'desc',
  search = '',
  rank = '',
  country = '',
  language = '',
}) => {
  const normalizedType = type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();
  const pageNum = Math.max(1, parseInt(page, 10));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10)));
  const sortField = resolveSortField(sort);
  const sortDirection = order.toLowerCase() === 'asc' ? 1 : -1;

  const cacheKey = `${normalizedType}:${pageNum}:${limitNum}:${sortField}:${sortDirection}:${search}:${rank}:${country}:${language}`;

  // Check In-Memory Cache
  if (leaderboardCache.has(cacheKey)) {
    const cached = leaderboardCache.get(cacheKey);
    if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
      return cached.data;
    }
    leaderboardCache.delete(cacheKey);
  }

  // Build MongoDB Filter Query
  const query = { type: normalizedType };

  if (search) {
    if (mongoose.Types.ObjectId.isValid(search)) {
      query.playerId = search;
    } else {
      query.username = { $regex: search, $options: 'i' };
    }
  }

  if (rank) {
    query.rank = { $regex: rank, $options: 'i' };
  }

  if (country) {
    query.country = country;
  }

  if (language) {
    query.favoriteProgrammingLanguage = { $regex: language, $options: 'i' };
  }

  // Query Database
  const total = await Leaderboard.countDocuments(query);

  const rawEntries = await Leaderboard.find(query)
    .sort({ [sortField]: sortDirection, xp: -1 })
    .skip((pageNum - 1) * limitNum)
    .limit(limitNum);

  // Compute 1-indexed rank position
  const rankings = rawEntries.map((entry, idx) => {
    const rankPosition = (pageNum - 1) * limitNum + idx + 1;
    return {
      rankPosition,
      playerId: entry.playerId,
      username: entry.username,
      avatar: entry.avatar,
      level: entry.level,
      xp: entry.xp,
      rank: entry.rank,
      wins: entry.wins,
      losses: entry.losses,
      winRate: entry.winRate,
      highestScore: entry.highestScore,
      longestCombo: entry.longestCombo,
      accuracy: entry.averageAccuracy,
      averageBattleTime: entry.averageBattleTime,
      totalBattles: entry.totalBattles,
      country: entry.country,
      favoriteProgrammingLanguage: entry.favoriteProgrammingLanguage,
    };
  });

  const responseData = {
    type: normalizedType,
    total,
    page: pageNum,
    limit: limitNum,
    totalPages: Math.ceil(total / limitNum),
    sortedBy: sortField,
    rankings,
  };

  // Cache Response Data
  leaderboardCache.set(cacheKey, {
    data: responseData,
    timestamp: Date.now(),
  });

  return responseData;
};

/**
 * GET Player Rank Across All Leaderboards
 */
export const getPlayerRank = async (identifier) => {
  let user;
  if (mongoose.Types.ObjectId.isValid(identifier)) {
    user = await User.findById(identifier);
  } else {
    user = await User.findOne({ username: identifier });
  }

  if (!user) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, 'Player not found');
  }

  const types = ['Global', 'Daily', 'Weekly', 'Monthly', 'Seasonal'];
  const rankCard = {};

  for (const type of types) {
    const higherCount = await Leaderboard.countDocuments({
      type,
      xp: { $gt: user.xp },
    });

    rankCard[type.toLowerCase()] = {
      rankPosition: higherCount + 1,
      xp: user.xp,
      rank: user.rank,
      level: user.level,
      wins: user.wins,
      winRate: user.winRate,
    };
  }

  return {
    playerId: user._id,
    username: user.username,
    avatar: user.avatar,
    level: user.level,
    xp: user.xp,
    rank: user.rank,
    ranks: rankCard,
  };
};

/**
 * Synchronize User to Leaderboards (Called automatically on battle finish)
 */
export const syncUserToLeaderboard = async (user) => {
  if (!user || !user._id) return;

  const types = ['Global', 'Daily', 'Weekly', 'Monthly', 'Seasonal'];

  for (const type of types) {
    const leaderboardId = `lb_${type.toLowerCase()}_${user._id}`;

    await Leaderboard.findOneAndUpdate(
      { type, playerId: user._id },
      {
        leaderboardId,
        type,
        playerId: user._id,
        username: user.username,
        avatar: user.avatar || '',
        level: user.level || 1,
        rank: user.rank || 'Bronze',
        xp: user.xp || 0,
        wins: user.wins || 0,
        losses: user.losses || 0,
        winRate: user.winRate || 0,
        highestScore: user.highestScore || 0,
        longestCombo: user.longestCombo || 0,
        averageAccuracy: user.averageAccuracy || 0,
        averageBattleTime: user.averageResponseTime || 0,
        totalBattles: user.totalBattles || 0,
        country: user.country || '',
        favoriteProgrammingLanguage: user.favoriteProgrammingLanguage || 'JavaScript',
      },
      { upsert: true, new: true }
    );
  }

  // Invalidate In-Memory Cache
  clearLeaderboardCache();

  // Broadcast Real-Time Socket.IO Update
  broadcastLeaderboardUpdate('Global', { updatedPlayerId: user._id, username: user.username });
};

export default {
  getLeaderboard,
  getPlayerRank,
  syncUserToLeaderboard,
  clearLeaderboardCache,
};
