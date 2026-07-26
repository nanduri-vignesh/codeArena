import mongoose from 'mongoose';
import User from '../models/User.js';
import ApiError from '../utils/ApiError.js';
import STATUS_CODES from '../constants/statusCodes.js';
import MESSAGES from '../constants/messages.js';

/**
 * Calculates user level based on total XP.
 * Level 1: 0 - 99 XP
 * Level 2: 100 - 249 XP
 * Level 3: 250 - 449 XP
 * Level 4: 450 - 699 XP...
 */
export const calculateLevel = (xp) => {
  if (!xp || xp < 100) return 1;
  let level = 1;
  let xpNeeded = 100;

  while (xp >= xpNeeded) {
    level++;
    xpNeeded += 50 * level + 50;
  }
  return level;
};

/**
 * Dynamic Rank calculation based on XP, Win Rate, and Wins
 */
export const calculateRank = (xp, winRate = 0, wins = 0) => {
  if (xp >= 35000 && winRate >= 70 && wins >= 100) return 'Radiant';
  if (xp >= 20000 && winRate >= 65 && wins >= 50) return 'Grandmaster';
  if (xp >= 12000) return 'Master';
  if (xp >= 7000) return 'Diamond';
  if (xp >= 3500) return 'Platinum';
  if (xp >= 1500) return 'Gold';
  if (xp >= 500) return 'Silver';
  return 'Bronze';
};

/**
 * Internal helper to recalculate user level, rank, total matches, and win rate
 */
export const recalculateUserStats = (user) => {
  user.totalMatches = user.wins + user.losses + user.draws;
  user.totalBattles = user.totalMatches;
  user.winRate = user.totalMatches > 0 ? Number(((user.wins / user.totalMatches) * 100).toFixed(1)) : 0;
  user.level = calculateLevel(user.xp);
  user.rank = calculateRank(user.xp, user.winRate, user.wins);
};

/**
 * Reusable Service Method: Add XP and Coins cleanly
 */
export const addXpAndCoins = async (userId, xpAmount = 0, coinAmount = 0) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, MESSAGES.ERROR.NOT_FOUND);
  }

  user.xp = Math.max(0, user.xp + xpAmount);
  user.coins = Math.max(0, user.coins + coinAmount);

  recalculateUserStats(user);
  await user.save();
  return user;
};

/**
 * Reusable Service Method: Record Battle Result (for future Battle Engine / Multiplayer)
 */
export const recordBattleResult = async (userId, battleData) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, MESSAGES.ERROR.NOT_FOUND);
  }

  const {
    matchId = `match_${Date.now()}`,
    gameMode = 'AI',
    opponentType = 'AI',
    opponentId = null,
    opponentName = 'AI Bot',
    questionCount = 10,
    solvedQuestions = 0,
    failedQuestions = 0,
    skippedQuestions = 0,
    hintsUsed = 0,
    programmingLanguage = 'javascript',
    difficulty = 'MEDIUM',
    score = 0,
    accuracy = 0,
    xpEarned = 0,
    coinsEarned = 0,
    timeTaken = 0,
    combo = 0,
    longestCombo = 0,
    result = 'Victory',
  } = battleData;

  // 1. Push record to history
  const battleRecord = {
    matchId,
    gameMode,
    opponentType,
    opponentId,
    opponentName,
    questionCount,
    solvedQuestions,
    failedQuestions,
    skippedQuestions,
    hintsUsed,
    programmingLanguage,
    difficulty,
    score,
    accuracy,
    xpEarned,
    coinsEarned,
    timeTaken,
    combo,
    longestCombo,
    result,
    startedAt: new Date(Date.now() - timeTaken * 1000),
    finishedAt: new Date(),
  };

  user.battleHistory.unshift(battleRecord);

  // Keep history array length optimized (last 100 matches)
  if (user.battleHistory.length > 100) {
    user.battleHistory = user.battleHistory.slice(0, 100);
  }

  // 2. Update match counters
  if (result === 'Victory') {
    user.wins += 1;
    user.currentStreak += 1;
    if (user.currentStreak > user.highestStreak) {
      user.highestStreak = user.currentStreak;
    }
  } else if (result === 'Defeat') {
    user.losses += 1;
    user.currentStreak = 0;
  } else {
    user.draws += 1;
  }

  if (gameMode === 'Ranked') user.rankedMatches += 1;
  else if (gameMode === 'AI') user.aiMatches += 1;
  else if (gameMode === 'Multiplayer') user.multiplayerMatches += 1;

  // 3. Update questions & performance stats
  user.totalQuestionsSolved += solvedQuestions;
  user.totalQuestionsSkipped += skippedQuestions;
  user.totalHintsUsed += hintsUsed;

  if (score > user.highestScore) user.highestScore = score;
  if (longestCombo > user.longestCombo) user.longestCombo = longestCombo;

  // Recalculate average accuracy & response time from history
  const totalAcc = user.battleHistory.reduce((acc, m) => acc + (m.accuracy || 0), 0);
  user.averageAccuracy = Number((totalAcc / user.battleHistory.length).toFixed(1));

  const totalTime = user.battleHistory.reduce((acc, m) => acc + (m.timeTaken || 0), 0);
  user.averageResponseTime = Number((totalTime / user.battleHistory.length).toFixed(1));

  // 4. Award XP & Coins
  user.xp = Math.max(0, user.xp + xpEarned);
  user.coins = Math.max(0, user.coins + coinsEarned);

  // 5. Recalculate Level & Rank
  recalculateUserStats(user);

  await user.save();

  // 6. Auto-sync player metrics to Leaderboard, Achievements & Daily Challenges
  try {
    const { syncUserToLeaderboard } = await import('./leaderboardService.js');
    await syncUserToLeaderboard(user);
  } catch (err) {
    console.error('Leaderboard auto-sync warning:', err.message);
  }

  try {
    const { checkAndUnlockAchievements } = await import('./achievementService.js');
    await checkAndUnlockAchievements(user, 'battle');
  } catch (err) {
    console.error('Achievement check warning:', err.message);
  }

  try {
    const { updatePlayerChallengeProgress } = await import('./dailyChallengeService.js');
    await updatePlayerChallengeProgress(user, battleData);
  } catch (err) {
    console.error('Daily challenge progress update warning:', err.message);
  }

  return user;
};

/**
 * Reusable Service Method: Award Title or Badge
 */
export const awardCosmetic = async (userId, type, item) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, MESSAGES.ERROR.NOT_FOUND);
  }

  if (type === 'title' && !user.ownedTitles.includes(item)) {
    user.ownedTitles.push(item);
  } else if (type === 'badge' && !user.ownedBadges.includes(item)) {
    user.ownedBadges.push(item);
  } else if (type === 'theme' && !user.ownedThemes.includes(item)) {
    user.ownedThemes.push(item);
  } else if (type === 'avatar' && !user.ownedAvatars.includes(item)) {
    user.ownedAvatars.push(item);
  }

  await user.save();
  return user;
};

/**
 * GET /api/v1/users/me Profile Service
 */
export const getMyProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, MESSAGES.ERROR.NOT_FOUND);
  }
  recalculateUserStats(user);
  return user;
};

/**
 * PUT /api/v1/users/me Profile Update Service
 */
export const updateMyProfile = async (userId, { username, avatar, bio, country, favoriteProgrammingLanguage }) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, MESSAGES.ERROR.NOT_FOUND);
  }

  if (username && username !== user.username) {
    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      throw new ApiError(STATUS_CODES.CONFLICT, MESSAGES.ERROR.DUPLICATE_USERNAME);
    }
    user.username = username;
  }

  if (avatar !== undefined) user.avatar = avatar;
  if (bio !== undefined) user.bio = bio;
  if (country !== undefined) user.country = country;
  if (favoriteProgrammingLanguage !== undefined) user.favoriteProgrammingLanguage = favoriteProgrammingLanguage;

  await user.save();
  return user;
};

/**
 * GET /api/v1/users/stats Diagnostics Service
 */
export const getMyStats = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, MESSAGES.ERROR.NOT_FOUND);
  }

  recalculateUserStats(user);

  return {
    level: user.level,
    xp: user.xp,
    coins: user.coins,
    rank: user.rank,
    wins: user.wins,
    losses: user.losses,
    draws: user.draws,
    totalBattles: user.totalBattles,
    totalMatches: user.totalMatches,
    rankedMatches: user.rankedMatches,
    aiMatches: user.aiMatches,
    multiplayerMatches: user.multiplayerMatches,
    winRate: user.winRate,
    currentStreak: user.currentStreak,
    highestStreak: user.highestStreak,
    longestCombo: user.longestCombo,
    averageAccuracy: user.averageAccuracy,
    averageResponseTime: user.averageResponseTime,
    highestScore: user.highestScore,
    totalQuestionsSolved: user.totalQuestionsSolved,
    totalQuestionsSkipped: user.totalQuestionsSkipped,
    totalHintsUsed: user.totalHintsUsed,
  };
};

/**
 * GET /api/v1/users/history Match History Service
 */
export const getMyHistory = async (userId, { limit = 20, page = 1 }) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, MESSAGES.ERROR.NOT_FOUND);
  }

  const history = user.battleHistory || [];
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedHistory = history.slice(startIndex, endIndex);

  return {
    total: history.length,
    page: Number(page),
    limit: Number(limit),
    totalPages: Math.ceil(history.length / limit),
    history: paginatedHistory,
  };
};

/**
 * GET /api/v1/users/:id Public Profile Service
 * Strictly hides email, password, refreshToken, and internal security info.
 */
export const getPublicProfile = async (identifier) => {
  let user;

  if (mongoose.Types.ObjectId.isValid(identifier)) {
    user = await User.findById(identifier);
  } else {
    user = await User.findOne({ username: identifier });
  }

  if (!user) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, MESSAGES.ERROR.NOT_FOUND);
  }

  recalculateUserStats(user);

  // Return strictly sanitized public player profile card
  return {
    id: user._id,
    username: user.username,
    avatar: user.avatar,
    bio: user.bio,
    country: user.country,
    favoriteProgrammingLanguage: user.favoriteProgrammingLanguage,
    level: user.level,
    xp: user.xp,
    rank: user.rank,
    wins: user.wins,
    losses: user.losses,
    draws: user.draws,
    totalMatches: user.totalMatches,
    winRate: user.winRate,
    currentStreak: user.currentStreak,
    highestStreak: user.highestStreak,
    longestCombo: user.longestCombo,
    averageAccuracy: user.averageAccuracy,
    highestScore: user.highestScore,
    totalQuestionsSolved: user.totalQuestionsSolved,
    unlockedTitles: user.unlockedTitles,
    ownedBadges: user.ownedBadges,
    createdAt: user.createdAt,
  };
};

export default {
  calculateLevel,
  calculateRank,
  recalculateUserStats,
  addXpAndCoins,
  recordBattleResult,
  awardCosmetic,
  getMyProfile,
  updateMyProfile,
  getMyStats,
  getMyHistory,
  getPublicProfile,
};
