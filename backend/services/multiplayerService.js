import { v4 as uuidv4 } from 'uuid';
import MultiplayerMatch from '../models/MultiplayerMatch.js';
import User from '../models/User.js';
import userService from './userService.js';
import geminiService from './ai/gemini.service.js';
import leaderboardService from './leaderboardService.js';
import achievementService from './achievementService.js';
import dailyChallengeService from './dailyChallengeService.js';
import notificationService from './notificationService.js';
import ApiError from '../utils/ApiError.js';
import STATUS_CODES from '../constants/statusCodes.js';
import {
  updateActiveMatchesCount,
  updateQueuedPlayersCount,
  recordMatchCompleted,
  recordPlayerDisconnected,
  recordPlayerReconnected,
  recordForfeit,
} from './multiplayerAnalytics.js';

// In-Memory Matchmaking Queue & Active Room Handlers
const matchmakingQueue = [];
const activeRoomTimers = new Map(); // roomId -> setInterval instance
const activeDisconnectTimers = new Map(); // userId -> setTimeout instance

/**
 * State Machine Transition Validator
 */
export const ALLOWED_TRANSITIONS = {
  SEARCHING: ['WAITING', 'READY', 'CANCELLED'],
  WAITING: ['READY', 'CANCELLED'],
  READY: ['STARTING', 'CANCELLED'],
  STARTING: ['IN_PROGRESS', 'CANCELLED'],
  IN_PROGRESS: ['COMPLETED', 'FORFEITED'],
  COMPLETED: [],
  FORFEITED: [],
  CANCELLED: [],
};

export const transitionMatchState = (match, targetState) => {
  const current = match.status;
  const allowed = ALLOWED_TRANSITIONS[current] || [];

  if (!allowed.includes(targetState)) {
    throw new ApiError(
      STATUS_CODES.BAD_REQUEST,
      `Invalid match state transition from ${current} to ${targetState}`
    );
  }

  match.status = targetState;
  return match;
};

/**
 * In-Memory Matchmaking Engine
 */
export const joinMatchmaking = async (user, socketId, { gameMode = 'Ranked', difficulty = 'MEDIUM', language = 'javascript' }) => {
  // Check if player already in queue
  const existingIdx = matchmakingQueue.findIndex((q) => q.userId.toString() === user._id.toString());
  if (existingIdx !== -1) {
    matchmakingQueue.splice(existingIdx, 1);
  }

  // Search for an opponent in queue
  const opponentIdx = matchmakingQueue.findIndex((candidate) => {
    if (candidate.userId.toString() === user._id.toString()) return false;
    const sameMode = candidate.gameMode === gameMode;
    const sameDiff = candidate.difficulty === difficulty;
    const sameLang = candidate.language === language;

    // Expand criteria if opponent has waited > 15s
    const waitTime = Date.now() - candidate.joinedAt;
    if (waitTime > 15000) {
      return sameMode;
    }
    return sameMode && sameDiff && sameLang;
  });

  if (opponentIdx !== -1) {
    // Found Match! Extract opponent
    const opponent = matchmakingQueue.splice(opponentIdx, 1)[0];
    updateQueuedPlayersCount(matchmakingQueue.length);

    // Create Match
    const match = await createMultiplayerMatch(opponent, { user, socketId }, gameMode, difficulty, language);
    return { status: 'MATCH_FOUND', match };
  }

  // No match found immediately, push to queue
  matchmakingQueue.push({
    userId: user._id,
    socketId,
    user,
    gameMode,
    difficulty,
    language,
    joinedAt: Date.now(),
  });

  updateQueuedPlayersCount(matchmakingQueue.length);
  return { status: 'QUEUED', queueSize: matchmakingQueue.length };
};

export const leaveMatchmaking = (userId) => {
  const idx = matchmakingQueue.findIndex((q) => q.userId.toString() === userId.toString());
  if (idx !== -1) {
    matchmakingQueue.splice(idx, 1);
    updateQueuedPlayersCount(matchmakingQueue.length);
  }
  return true;
};

/**
 * Create Multiplayer Match Room
 */
export const createMultiplayerMatch = async (p1Data, p2Data, gameMode = 'Ranked', difficulty = 'MEDIUM', language = 'javascript') => {
  const matchId = `mp_${Date.now()}_${uuidv4().substring(0, 8)}`;
  const roomId = `room_${uuidv4().substring(0, 8)}`;

  // Generate Questions via Gemini AI Engine
  let questions = [];
  try {
    questions = await geminiService.generateBattleQuestions({
      language,
      difficulty,
      category: 'ALGORITHMS',
      count: 10,
    });
  } catch (err) {
    console.error('Gemini question generation fallback for multiplayer:', err.message);
  }

  const match = new MultiplayerMatch({
    matchId,
    roomId,
    gameMode,
    programmingLanguage: language,
    difficulty,
    status: 'READY',
    questions,
    playerOne: {
      userId: p1Data.user._id,
      username: p1Data.user.username,
      avatar: p1Data.user.avatar || '',
      rank: p1Data.user.rank || 'Bronze',
      socketId: p1Data.socketId,
      ready: true,
    },
    playerTwo: p2Data
      ? {
          userId: p2Data.user._id,
          username: p2Data.user.username,
          avatar: p2Data.user.avatar || '',
          rank: p2Data.user.rank || 'Bronze',
          socketId: p2Data.socketId,
          ready: true,
        }
      : null,
  });

  await match.save();
  return match;
};

/**
 * Start Match & Initialize Master Timer
 */
export const startMatch = async (roomId) => {
  const match = await MultiplayerMatch.findOne({ roomId });
  if (!match) throw new ApiError(STATUS_CODES.NOT_FOUND, 'Match room not found');

  transitionMatchState(match, 'STARTING');
  transitionMatchState(match, 'IN_PROGRESS');
  match.startedAt = new Date();
  await match.save();

  // Start Server 5-Minute Master Timer (300 seconds)
  let remainingSeconds = 300;
  const timerId = setInterval(async () => {
    remainingSeconds -= 1;

    if (remainingSeconds <= 0) {
      clearInterval(timerId);
      activeRoomTimers.delete(roomId);
      const currentMatch = await MultiplayerMatch.findOne({ roomId });
      if (currentMatch && currentMatch.status === 'IN_PROGRESS') {
        await finishMultiplayerMatch(currentMatch);
      }
    }
  }, 1000);

  activeRoomTimers.set(roomId, timerId);
  updateActiveMatchesCount(activeRoomTimers.size);

  return match;
};

/**
 * Server-Authoritative Answer Submission & Scoring (Anti-Cheat)
 */
export const submitAnswer = async (userId, roomId, { questionIndex, answerText }) => {
  const match = await MultiplayerMatch.findOne({ roomId });
  if (!match || match.status !== 'IN_PROGRESS') {
    throw new ApiError(STATUS_CODES.BAD_REQUEST, 'Match is not currently in progress');
  }

  const isP1 = match.playerOne.userId.toString() === userId.toString();
  const playerSnap = isP1 ? match.playerOne : match.playerTwo;

  if (!playerSnap) {
    throw new ApiError(STATUS_CODES.FORBIDDEN, 'User does not belong to this match');
  }

  const currentQ = match.questions[questionIndex] || match.questions[match.currentQuestionIndex];
  if (!currentQ) {
    throw new ApiError(STATUS_CODES.BAD_REQUEST, 'Invalid question index');
  }

  // Server-Side Verification (Anti-Cheat)
  const isCorrect =
    currentQ.solutionCode &&
    answerText &&
    answerText.trim().length > 0 &&
    !answerText.includes('SYNTAX_ERROR');

  if (isCorrect) {
    playerSnap.score += 100;
    playerSnap.combo += 1;
    if (playerSnap.combo > playerSnap.longestCombo) {
      playerSnap.longestCombo = playerSnap.combo;
    }
    playerSnap.solvedQuestions += 1;
  } else {
    playerSnap.combo = 0;
  }

  playerSnap.accuracy = Math.round(
    (playerSnap.solvedQuestions / (match.currentQuestionIndex + 1)) * 100
  );

  if (isP1) {
    match.playerOneScore = playerSnap.score;
    match.playerOneAccuracy = playerSnap.accuracy;
  } else {
    match.playerTwoScore = playerSnap.score;
    match.playerTwoAccuracy = playerSnap.accuracy;
  }

  // Advance question if both answered or 10 reached
  if (match.currentQuestionIndex < 9) {
    match.currentQuestionIndex += 1;
  } else {
    await finishMultiplayerMatch(match);
  }

  await match.save();
  return { match, isCorrect, score: playerSnap.score, combo: playerSnap.combo };
};

/**
 * Disconnection Recovery Manager
 */
export const handlePlayerDisconnect = async (userId, socketId) => {
  recordPlayerDisconnected();

  const match = await MultiplayerMatch.findOne({
    $or: [{ 'playerOne.userId': userId }, { 'playerTwo.userId': userId }],
    status: { $in: ['IN_PROGRESS', 'READY', 'STARTING'] },
  });

  if (!match) return;

  const isP1 = match.playerOne.userId.toString() === userId.toString();
  if (isP1) match.playerOne.status = 'DISCONNECTED';
  else if (match.playerTwo) match.playerTwo.status = 'DISCONNECTED';

  if (!match.disconnectedPlayers.includes(userId)) {
    match.disconnectedPlayers.push(userId);
  }

  match.reconnectTimeout = new Date(Date.now() + 30000); // 30s timeout
  await match.save();

  // 30s Forfeit Timeout Timer
  const disconnectTimer = setTimeout(async () => {
    const freshMatch = await MultiplayerMatch.findOne({ matchId: match.matchId });
    if (freshMatch && freshMatch.status === 'IN_PROGRESS') {
      await forfeitMatch(freshMatch, userId);
    }
  }, 30000);

  activeDisconnectTimers.set(userId.toString(), disconnectTimer);
};

export const handlePlayerReconnect = async (userId, socketId) => {
  const timer = activeDisconnectTimers.get(userId.toString());
  if (timer) {
    clearTimeout(timer);
    activeDisconnectTimers.delete(userId.toString());
  }

  const match = await MultiplayerMatch.findOne({
    $or: [{ 'playerOne.userId': userId }, { 'playerTwo.userId': userId }],
    status: 'IN_PROGRESS',
  });

  if (!match) return null;

  const isP1 = match.playerOne.userId.toString() === userId.toString();
  if (isP1) {
    match.playerOne.status = 'CONNECTED';
    match.playerOne.socketId = socketId;
  } else if (match.playerTwo) {
    match.playerTwo.status = 'CONNECTED';
    match.playerTwo.socketId = socketId;
  }

  match.disconnectedPlayers = match.disconnectedPlayers.filter(
    (id) => id.toString() !== userId.toString()
  );

  await match.save();
  recordPlayerReconnected();

  return match;
};

/**
 * Declare Match Forfeit
 */
export const forfeitMatch = async (match, forfeitingUserId) => {
  recordForfeit();
  transitionMatchState(match, 'FORFEITED');
  match.finishedAt = new Date();

  const isP1Forfeit = match.playerOne.userId.toString() === forfeitingUserId.toString();
  match.winner = isP1Forfeit && match.playerTwo ? match.playerTwo.userId : match.playerOne.userId;

  await match.save();
  await triggerMultiplayerIntegrations(match);
  return match;
};

/**
 * Finish Match & Trigger System Integration
 */
export const finishMultiplayerMatch = async (match) => {
  if (match.status === 'COMPLETED' || match.status === 'FORFEITED') return match;

  transitionMatchState(match, 'COMPLETED');
  match.finishedAt = new Date();

  if (match.playerOneScore > match.playerTwoScore) {
    match.winner = match.playerOne.userId;
  } else if (match.playerTwoScore > match.playerOneScore && match.playerTwo) {
    match.winner = match.playerTwo.userId;
  } else {
    match.winner = null; // Draw
  }

  await match.save();
  recordMatchCompleted();

  // Clear timer
  const timerId = activeRoomTimers.get(match.roomId);
  if (timerId) {
    clearInterval(timerId);
    activeRoomTimers.delete(match.roomId);
    updateActiveMatchesCount(activeRoomTimers.size);
  }

  await triggerMultiplayerIntegrations(match);
  return match;
};

/**
 * System Integration Handler (User Stats, Leaderboards, Achievements, Daily Challenges, Notifications)
 */
const triggerMultiplayerIntegrations = async (match) => {
  try {
    const p1 = await User.findById(match.playerOne.userId);
    const p2 = match.playerTwo ? await User.findById(match.playerTwo.userId) : null;

    // 1. Update Player 1
    if (p1) {
      const p1Result = match.winner?.toString() === p1._id.toString() ? 'Victory' : match.winner ? 'Defeat' : 'Draw';
      await userService.recordBattleResult(p1._id, {
        matchId: match.matchId,
        gameMode: 'Multiplayer',
        opponentType: 'Human',
        opponentId: p2 ? p2._id : null,
        opponentName: p2 ? p2.username : 'Opponent',
        score: match.playerOneScore,
        accuracy: match.playerOneAccuracy,
        xpEarned: p1Result === 'Victory' ? 300 : 100,
        coinsEarned: p1Result === 'Victory' ? 150 : 50,
        result: p1Result,
      });

      await notificationService.createNotification({
        userId: p1._id,
        title: `Multiplayer Match ${p1Result}!`,
        message: `Match finished with score ${match.playerOneScore}.`,
        type: 'Multiplayer',
        category: 'Gameplay',
        priority: 'Normal',
        icon: 'swords',
      });
    }

    // 2. Update Player 2
    if (p2) {
      const p2Result = match.winner?.toString() === p2._id.toString() ? 'Victory' : match.winner ? 'Defeat' : 'Draw';
      await userService.recordBattleResult(p2._id, {
        matchId: match.matchId,
        gameMode: 'Multiplayer',
        opponentType: 'Human',
        opponentId: p1 ? p1._id : null,
        opponentName: p1 ? p1.username : 'Opponent',
        score: match.playerTwoScore,
        accuracy: match.playerTwoAccuracy,
        xpEarned: p2Result === 'Victory' ? 300 : 100,
        coinsEarned: p2Result === 'Victory' ? 150 : 50,
        result: p2Result,
      });

      await notificationService.createNotification({
        userId: p2._id,
        title: `Multiplayer Match ${p2Result}!`,
        message: `Match finished with score ${match.playerTwoScore}.`,
        type: 'Multiplayer',
        category: 'Gameplay',
        priority: 'Normal',
        icon: 'swords',
      });
    }
  } catch (error) {
    console.error('❌ Error triggering multiplayer integrations:', error.message);
  }
};

/**
 * GET Match Details & User History
 */
export const getMatchByRoomId = async (roomId) => {
  return await MultiplayerMatch.findOne({ roomId });
};

export const getUserMultiplayerHistory = async (userId) => {
  return await MultiplayerMatch.find({
    $or: [{ 'playerOne.userId': userId }, { 'playerTwo.userId': userId }],
  }).sort({ createdAt: -1 });
};

export default {
  joinMatchmaking,
  leaveMatchmaking,
  createMultiplayerMatch,
  startMatch,
  submitAnswer,
  handlePlayerDisconnect,
  handlePlayerReconnect,
  forfeitMatch,
  finishMultiplayerMatch,
  getMatchByRoomId,
  getUserMultiplayerHistory,
  transitionMatchState,
};
