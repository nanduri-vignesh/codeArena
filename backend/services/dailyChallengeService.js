import { v4 as uuidv4 } from 'uuid';
import DailyChallenge from '../models/DailyChallenge.js';
import UserDailyChallenge from '../models/UserDailyChallenge.js';
import User from '../models/User.js';
import userService from './userService.js';
import achievementService from './achievementService.js';
import ApiError from '../utils/ApiError.js';
import STATUS_CODES from '../constants/statusCodes.js';
import mockDailyChallengeTemplates from '../data/seedDailyChallenges.js';
import {
  notifyDailyChallengeAssigned,
  notifyDailyChallengeProgress,
  notifyDailyChallengeCompleted,
  notifyDailyChallengeClaimed,
} from '../sockets/dailyChallengeSocket.js';

// In-Memory Active Challenges Cache
let activeChallengesCache = null;
let activeCacheDate = null;

/**
 * Get Today's Start and End Dates
 */
const getTodayDateRange = () => {
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  const end = new Date();
  end.setHours(23, 59, 59, 999);

  return { start, end };
};

/**
 * Generate Today's 3 Active Daily Challenges
 */
export const generateDailyChallenges = async () => {
  const { start, end } = getTodayDateRange();
  const dateStr = start.toISOString().split('T')[0];

  // 1. Check if challenges already exist for today
  let existing = await DailyChallenge.find({
    challengeDate: { $gte: start, $lte: end },
    isActive: true,
  });

  if (existing && existing.length >= 3) {
    activeChallengesCache = existing;
    activeCacheDate = dateStr;
    return existing;
  }

  // 2. Build new daily challenge documents
  const challengesToCreate = mockDailyChallengeTemplates.map((tpl, idx) => ({
    challengeId: `dc_${dateStr}_${idx + 1}_${uuidv4().substring(0, 4)}`,
    title: tpl.title,
    description: tpl.description,
    category: tpl.category,
    objective: tpl.objective,
    targetValue: tpl.targetValue,
    rewardXP: tpl.rewardXP,
    rewardCoins: tpl.rewardCoins,
    rewardBadge: tpl.rewardBadge || '',
    rewardTitle: tpl.rewardTitle || '',
    isActive: true,
    challengeDate: start,
    expiresAt: end,
  }));

  const created = await DailyChallenge.insertMany(challengesToCreate);
  activeChallengesCache = created;
  activeCacheDate = dateStr;

  console.log(`✨ Generated ${created.length} active Daily Challenges for ${dateStr}`);
  return created;
};

/**
 * GET Active Daily Challenge Definitions
 */
export const getActiveDailyChallenges = async () => {
  const { start } = getTodayDateRange();
  const dateStr = start.toISOString().split('T')[0];

  if (activeChallengesCache && activeCacheDate === dateStr) {
    return activeChallengesCache;
  }

  return await generateDailyChallenges();
};

/**
 * Assign Active Daily Challenges to User
 */
export const assignDailyChallengesToUser = async (userId) => {
  const activeChallenges = await getActiveDailyChallenges();
  const assignedList = [];

  for (const challenge of activeChallenges) {
    let userChallenge = await UserDailyChallenge.findOne({
      userId,
      challengeId: challenge.challengeId,
    });

    if (!userChallenge) {
      userChallenge = await UserDailyChallenge.create({
        userId,
        challengeId: challenge.challengeId,
        target: challenge.targetValue,
        progress: 0,
        completed: false,
        claimed: false,
        assignedAt: new Date(),
      });
    }

    assignedList.push({
      challengeId: challenge.challengeId,
      title: challenge.title,
      description: challenge.description,
      category: challenge.category,
      objective: challenge.objective,
      target: challenge.targetValue,
      progress: userChallenge.progress,
      completed: userChallenge.completed,
      claimed: userChallenge.claimed,
      rewardXP: challenge.rewardXP,
      rewardCoins: challenge.rewardCoins,
      rewardBadge: challenge.rewardBadge,
      rewardTitle: challenge.rewardTitle,
      expiresAt: challenge.expiresAt,
    });
  }

  return assignedList;
};

/**
 * Auto-Update Player Challenge Progress after Battle Conclusion
 */
export const updatePlayerChallengeProgress = async (user, battleData) => {
  if (!user || !user._id) return;

  const assignedChallenges = await assignDailyChallengesToUser(user._id);

  for (const item of assignedChallenges) {
    if (item.completed) continue; // Skip already completed challenges

    let userChallenge = await UserDailyChallenge.findOne({
      userId: user._id,
      challengeId: item.challengeId,
    });

    if (!userChallenge) continue;

    let delta = 0;
    const obj = item.objective;

    if (obj === 'solve_questions') {
      delta = battleData.solvedQuestions || 0;
      userChallenge.progress += delta;
    } else if (obj === 'win_battles' && battleData.result === 'Victory') {
      userChallenge.progress += 1;
    } else if (obj === 'win_streak') {
      userChallenge.progress = user.currentStreak || 0;
    } else if (obj === 'accuracy') {
      userChallenge.progress = Math.max(userChallenge.progress, battleData.accuracy || 0);
    } else if (obj === 'ranked_battle' && battleData.gameMode === 'Ranked') {
      userChallenge.progress += 1;
    } else if (obj === 'ai_battle' && battleData.gameMode === 'AI') {
      userChallenge.progress += 1;
    } else if (obj === 'no_hints' && (battleData.hintsUsed || 0) === 0) {
      userChallenge.progress += 1;
    } else if (obj === 'no_skips' && (battleData.skippedQuestions || 0) === 0) {
      userChallenge.progress += 1;
    }

    // Check completion state
    if (userChallenge.progress >= userChallenge.target && !userChallenge.completed) {
      userChallenge.completed = true;
      userChallenge.completedAt = new Date();
      notifyDailyChallengeCompleted(user._id, item.challengeId);
    }

    await userChallenge.save();

    // Emit real-time progress update
    notifyDailyChallengeProgress(
      user._id,
      item.challengeId,
      userChallenge.progress,
      userChallenge.target
    );
  }
};

/**
 * POST /api/v1/daily-challenges/:id/claim Service
 * Grants XP & Coins (syncing Leaderboards) and checks Achievements
 */
export const claimDailyChallengeReward = async (userId, challengeId) => {
  const userChallenge = await UserDailyChallenge.findOne({
    userId,
    challengeId,
  });

  if (!userChallenge) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, 'Daily challenge assignment not found');
  }

  if (!userChallenge.completed) {
    throw new ApiError(STATUS_CODES.BAD_REQUEST, 'Daily challenge is not completed yet');
  }

  if (userChallenge.claimed) {
    throw new ApiError(STATUS_CODES.CONFLICT, 'Reward has already been claimed for this challenge');
  }

  // 1. Mark claimed
  userChallenge.claimed = true;
  userChallenge.claimedAt = new Date();
  await userChallenge.save();

  // 2. Fetch challenge definition for reward amounts
  const challengeDef = await DailyChallenge.findOne({ challengeId });
  const rewardXP = challengeDef ? challengeDef.rewardXP : 200;
  const rewardCoins = challengeDef ? challengeDef.rewardCoins : 100;
  const rewardBadge = challengeDef ? challengeDef.rewardBadge : '';
  const rewardTitle = challengeDef ? challengeDef.rewardTitle : '';

  // 3. Grant XP & Coins via User Service (which automatically syncs Leaderboard!)
  const updatedUser = await userService.addXpAndCoins(userId, rewardXP, rewardCoins);

  if (rewardBadge) await userService.awardCosmetic(userId, 'badge', rewardBadge);
  if (rewardTitle) await userService.awardCosmetic(userId, 'title', rewardTitle);

  // 4. Trigger Achievement System Check
  try {
    await achievementService.checkAndUnlockAchievements(updatedUser, 'daily_challenge');
  } catch (err) {
    console.error('Achievement check warning during daily challenge claim:', err.message);
  }

  // 5. Emit Socket.IO event & Create Centralized Notification
  notifyDailyChallengeClaimed(userId, challengeId, {
    xp: rewardXP,
    coins: rewardCoins,
    badge: rewardBadge,
    title: rewardTitle,
  });

  try {
    const { createNotification } = await import('./notificationService.js');
    await createNotification({
      userId,
      title: 'Daily Challenge Reward Claimed!',
      message: `You earned +${rewardXP} XP and +${rewardCoins} Coins!`,
      type: 'Daily Challenge',
      category: 'Rewards',
      priority: 'Normal',
      icon: 'gift',
      data: { challengeId, rewardXP, rewardCoins, rewardBadge, rewardTitle },
    });
  } catch (err) {
    console.error('Notification creation warning on daily challenge claim:', err.message);
  }

  return {
    challengeId,
    claimed: true,
    rewards: {
      xp: rewardXP,
      coins: rewardCoins,
      badge: rewardBadge,
      title: rewardTitle,
    },
    user: {
      level: updatedUser.level,
      xp: updatedUser.xp,
      coins: updatedUser.coins,
      rank: updatedUser.rank,
    },
  };
};

/**
 * GET /api/v1/daily-challenges/history Service
 */
export const getUserChallengeHistory = async (userId) => {
  const history = await UserDailyChallenge.find({
    userId,
    completed: true,
  }).sort({ completedAt: -1 });

  return history;
};

export default {
  generateDailyChallenges,
  getActiveDailyChallenges,
  assignDailyChallengesToUser,
  updatePlayerChallengeProgress,
  claimDailyChallengeReward,
  getUserChallengeHistory,
};
