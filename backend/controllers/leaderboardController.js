import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import STATUS_CODES from '../constants/statusCodes.js';
import leaderboardService from '../services/leaderboardService.js';

export const getGlobalLeaderboard = asyncHandler(async (req, res) => {
  const data = await leaderboardService.getLeaderboard({
    type: 'Global',
    ...req.query,
  });

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    data,
    'Global rankings retrieved successfully'
  );
});

export const getDailyLeaderboard = asyncHandler(async (req, res) => {
  const data = await leaderboardService.getLeaderboard({
    type: 'Daily',
    ...req.query,
  });

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    data,
    'Daily rankings retrieved successfully'
  );
});

export const getWeeklyLeaderboard = asyncHandler(async (req, res) => {
  const data = await leaderboardService.getLeaderboard({
    type: 'Weekly',
    ...req.query,
  });

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    data,
    'Weekly rankings retrieved successfully'
  );
});

export const getMonthlyLeaderboard = asyncHandler(async (req, res) => {
  const data = await leaderboardService.getLeaderboard({
    type: 'Monthly',
    ...req.query,
  });

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    data,
    'Monthly rankings retrieved successfully'
  );
});

export const getSeasonalLeaderboard = asyncHandler(async (req, res) => {
  const data = await leaderboardService.getLeaderboard({
    type: 'Seasonal',
    ...req.query,
  });

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    data,
    'Seasonal rankings retrieved successfully'
  );
});

export const getPlayerRank = asyncHandler(async (req, res) => {
  const playerRankCard = await leaderboardService.getPlayerRank(req.params.id);

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    playerRankCard,
    'Player rank position card retrieved successfully'
  );
});

export default {
  getGlobalLeaderboard,
  getDailyLeaderboard,
  getWeeklyLeaderboard,
  getMonthlyLeaderboard,
  getSeasonalLeaderboard,
  getPlayerRank,
};
