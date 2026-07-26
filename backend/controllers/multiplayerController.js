import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import STATUS_CODES from '../constants/statusCodes.js';
import multiplayerService from '../services/multiplayerService.js';
import { getMultiplayerMetrics } from '../services/multiplayerAnalytics.js';

export const createPrivateRoom = asyncHandler(async (req, res) => {
  const { gameMode = 'Private', difficulty = 'MEDIUM', programmingLanguage = 'javascript' } = req.body;
  const match = await multiplayerService.createMultiplayerMatch(
    { user: req.user, socketId: '' },
    null,
    gameMode,
    difficulty,
    programmingLanguage
  );

  return ApiResponse.send(
    res,
    STATUS_CODES.CREATED,
    match,
    'Private multiplayer match room created successfully'
  );
});

export const getMatchDetails = asyncHandler(async (req, res) => {
  const match = await multiplayerService.getMatchByRoomId(req.params.id);
  if (!match) {
    return ApiResponse.error(res, STATUS_CODES.NOT_FOUND, 'Match room not found');
  }

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    match,
    'Match room details retrieved successfully'
  );
});

export const getMyMultiplayerHistory = asyncHandler(async (req, res) => {
  const history = await multiplayerService.getUserMultiplayerHistory(req.user._id);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    history,
    'Player multiplayer match history retrieved successfully'
  );
});

export const getMultiplayerStats = asyncHandler(async (req, res) => {
  const metrics = getMultiplayerMetrics();
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    metrics,
    'Multiplayer system metrics retrieved successfully'
  );
});

export default {
  createPrivateRoom,
  getMatchDetails,
  getMyMultiplayerHistory,
  getMultiplayerStats,
};
