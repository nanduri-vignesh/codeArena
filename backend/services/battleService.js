import { v4 as uuidv4 } from 'uuid';
import Battle from '../models/Battle.js';
import Question from '../models/Question.js';
import User from '../models/User.js';
import userService from './userService.js';
import geminiService from './ai/gemini.service.js';
import ApiError from '../utils/ApiError.js';
import STATUS_CODES from '../constants/statusCodes.js';
import MESSAGES from '../constants/messages.js';

/**
 * Scoring Algorithm Helper
 */
export const calculateAnswerScore = (isCorrect, timeRemaining = 30, currentCombo = 0, hintsUsed = 0) => {
  if (!isCorrect) return { points: 0, comboBonus: 0, speedBonus: 0 };

  const basePoints = 100;
  const speedBonus = Math.max(0, Math.floor(timeRemaining * 2));
  const comboMultiplier = 1 + Math.min(currentCombo * 0.1, 1.0); // max 2x multiplier
  const subtotal = Math.round((basePoints + speedBonus) * comboMultiplier);
  const hintPenalty = hintsUsed * 15;

  const finalPoints = Math.max(10, subtotal - hintPenalty);
  return { points: finalPoints, speedBonus, comboBonus: Math.round(basePoints * (comboMultiplier - 1)) };
};

/**
 * Sanitize question for client transmission (strip correctAnswer)
 */
export const sanitizeQuestionForClient = (q) => {
  if (!q) return null;
  const obj = q.toObject ? q.toObject() : { ...q };
  delete obj.correctAnswer;
  if (obj.options) {
    obj.options = obj.options.map((opt) => {
      const copy = { ...opt };
      delete copy.isCorrect;
      return copy;
    });
  }
  return obj;
};

/**
 * POST /api/v1/battles/start Service
 */
export const startBattle = async ({ userId, mode = 'AI', difficulty = 'MEDIUM', programmingLanguage = 'javascript', category = 'Algorithms' }) => {
  // 1. Generate AI questions via Google Gemini Service (with automated caching, retries & seed fallback)
  const aiQuestions = await geminiService.generateBattleQuestions({
    language: programmingLanguage,
    difficulty,
    category,
    count: 10,
  });

  const matchId = `match_${Date.now()}_${uuidv4().substring(0, 8)}`;

  // 2. Create Battle Record
  const battle = new Battle({
    matchId,
    playerId: userId,
    opponentType: mode === 'Multiplayer' ? 'HUMAN' : 'AI',
    gameMode: mode,
    programmingLanguage: programmingLanguage.toLowerCase(),
    difficulty: difficulty.toUpperCase(),
    status: 'Active',
    questions: aiQuestions,
    currentQuestionIndex: 0,
    startedAt: new Date(),
  });

  await battle.save();

  // 3. Prepare client response (sanitizing current question)
  const clientQuestions = battle.questions.map(sanitizeQuestionForClient);
  const battleObj = battle.toObject();
  battleObj.questions = clientQuestions;

  return battleObj;
};

/**
 * POST /api/v1/battles/submit Service
 */
export const submitAnswer = async ({ userId, battleId, questionId, answer, timeRemaining = 30 }) => {
  const battle = await Battle.findOne({
    $or: [{ _id: battleId }, { matchId: battleId }],
    playerId: userId,
    status: 'Active',
  });

  if (!battle) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, 'Active battle session not found');
  }

  const currentQ = battle.questions[battle.currentQuestionIndex];
  if (!currentQ) {
    throw new ApiError(STATUS_CODES.BAD_REQUEST, 'No remaining questions in this battle');
  }

  // Check correctness against correctAnswer text or option ID
  const isCorrect =
    String(answer).trim().toLowerCase() === String(currentQ.correctAnswer).trim().toLowerCase() ||
    (currentQ.options && currentQ.options.some((opt) => opt.id === answer && opt.isCorrect));

  if (isCorrect) {
    battle.solvedQuestions += 1;
    battle.combo += 1;
    if (battle.combo > battle.longestCombo) {
      battle.longestCombo = battle.combo;
    }

    const { points } = calculateAnswerScore(true, timeRemaining, battle.combo, battle.hintsUsed);
    battle.score += points;
    battle.xpEarned += 50;
    battle.coinsEarned += 10;
  } else {
    battle.failedQuestions += 1;
    battle.combo = 0;
  }

  // Advance index & calculate accuracy
  battle.currentQuestionIndex += 1;
  const totalAnswered = battle.solvedQuestions + battle.failedQuestions + battle.skippedQuestions;
  battle.accuracy = totalAnswered > 0 ? Math.round((battle.solvedQuestions / totalAnswered) * 100) : 0;

  // Auto complete battle if all questions answered
  let isCompleted = false;
  if (battle.currentQuestionIndex >= battle.questions.length) {
    isCompleted = true;
  }

  await battle.save();

  if (isCompleted) {
    return await endBattle({ userId, battleId: battle._id });
  }

  const battleObj = battle.toObject();
  battleObj.questions = battleObj.questions.map(sanitizeQuestionForClient);
  return { isCorrect, battle: battleObj };
};

/**
 * POST /api/v1/battles/skip Service
 */
export const skipQuestion = async ({ userId, battleId, questionId }) => {
  const battle = await Battle.findOne({
    $or: [{ _id: battleId }, { matchId: battleId }],
    playerId: userId,
    status: 'Active',
  });

  if (!battle) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, 'Active battle session not found');
  }

  battle.skippedQuestions += 1;
  battle.combo = 0;
  battle.xpEarned = Math.max(0, battle.xpEarned - 25);
  battle.currentQuestionIndex += 1;

  const totalAnswered = battle.solvedQuestions + battle.failedQuestions + battle.skippedQuestions;
  battle.accuracy = totalAnswered > 0 ? Math.round((battle.solvedQuestions / totalAnswered) * 100) : 0;

  let isCompleted = false;
  if (battle.currentQuestionIndex >= battle.questions.length) {
    isCompleted = true;
  }

  await battle.save();

  if (isCompleted) {
    return await endBattle({ userId, battleId: battle._id });
  }

  const battleObj = battle.toObject();
  battleObj.questions = battleObj.questions.map(sanitizeQuestionForClient);
  return battleObj;
};

/**
 * POST /api/v1/battles/hint Service
 */
export const getHint = async ({ userId, battleId, questionId }) => {
  const battle = await Battle.findOne({
    $or: [{ _id: battleId }, { matchId: battleId }],
    playerId: userId,
    status: 'Active',
  });

  if (!battle) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, 'Active battle session not found');
  }

  const currentQ = battle.questions[battle.currentQuestionIndex];
  if (!currentQ) {
    throw new ApiError(STATUS_CODES.BAD_REQUEST, 'Question not found');
  }

  battle.hintsUsed += 1;
  battle.score = Math.max(0, battle.score - 15);
  await battle.save();

  return {
    hint: currentQ.explanation || currentQ.hint || 'Analyze edge cases and variable types carefully.',
    hintsUsed: battle.hintsUsed,
    updatedScore: battle.score,
  };
};

/**
 * POST /api/v1/battles/end Service
 * Calculates metrics and updates User profile via userService.recordBattleResult
 */
export const endBattle = async ({ userId, battleId }) => {
  const battle = await Battle.findOne({
    $or: [{ _id: battleId }, { matchId: battleId }],
    playerId: userId,
  });

  if (!battle) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, 'Battle record not found');
  }

  if (battle.status !== 'Completed') {
    battle.status = 'Completed';
    battle.finishedAt = new Date();
    battle.totalTime = Math.round((battle.finishedAt - battle.startedAt) / 1000);

    // Determine Victory or Defeat
    if (battle.accuracy >= 60 || battle.score >= 200) {
      battle.result = 'Victory';
      battle.winner = 'Player';
    } else if (battle.solvedQuestions > 0 && battle.solvedQuestions === battle.failedQuestions) {
      battle.result = 'Draw';
      battle.winner = 'Draw';
    } else {
      battle.result = 'Defeat';
      battle.winner = 'Opponent';
    }

    await battle.save();

    // Call reusable User Service method to record match in User statistics & history!
    await userService.recordBattleResult(userId, {
      matchId: battle.matchId,
      gameMode: battle.gameMode,
      opponentType: battle.opponentType,
      opponentName: battle.opponentType === 'AI' ? 'Claude 3.7 AI Bot' : 'Human Challenger',
      questionCount: battle.questions.length,
      solvedQuestions: battle.solvedQuestions,
      failedQuestions: battle.failedQuestions,
      skippedQuestions: battle.skippedQuestions,
      hintsUsed: battle.hintsUsed,
      programmingLanguage: battle.programmingLanguage,
      difficulty: battle.difficulty,
      score: battle.score,
      accuracy: battle.accuracy,
      xpEarned: battle.xpEarned,
      coinsEarned: battle.coinsEarned,
      timeTaken: battle.totalTime,
      combo: battle.combo,
      longestCombo: battle.longestCombo,
      result: battle.result,
    });
  }

  const battleObj = battle.toObject();
  battleObj.questions = battleObj.questions.map(sanitizeQuestionForClient);
  return battleObj;
};

/**
 * GET /api/v1/battles/:id Service
 */
export const getBattleById = async (userId, battleId) => {
  const battle = await Battle.findOne({
    $or: [{ _id: battleId }, { matchId: battleId }],
    playerId: userId,
  });

  if (!battle) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, 'Battle session not found');
  }

  const battleObj = battle.toObject();
  battleObj.questions = battleObj.questions.map(sanitizeQuestionForClient);
  return battleObj;
};

/**
 * GET /api/v1/battles/history Service
 */
export const getBattleHistory = async (userId, { limit = 20, page = 1 }) => {
  const battles = await Battle.find({ playerId: userId })
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  const total = await Battle.countDocuments({ playerId: userId });

  return {
    total,
    page: Number(page),
    limit: Number(limit),
    totalPages: Math.ceil(total / limit),
    battles,
  };
};

export default {
  startBattle,
  submitAnswer,
  skipQuestion,
  getHint,
  endBattle,
  getBattleById,
  getBattleHistory,
};
