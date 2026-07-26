import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import STATUS_CODES from '../constants/statusCodes.js';
import achievementService from '../services/achievementService.js';

export const getAchievements = asyncHandler(async (req, res) => {
  const achievements = await achievementService.getAchievementsList();
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    achievements,
    'Achievement definitions retrieved successfully'
  );
});

export const getAchievementById = asyncHandler(async (req, res) => {
  const achievement = await achievementService.getAchievementById(req.params.id);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    achievement,
    'Achievement details retrieved successfully'
  );
});

export const getMyUnlockedAchievements = asyncHandler(async (req, res) => {
  const data = await achievementService.getMyUnlockedAchievements(req.user._id);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    data,
    'Player unlocked achievements retrieved successfully'
  );
});

export const getMyAchievementProgress = asyncHandler(async (req, res) => {
  const progressData = await achievementService.getMyAchievementProgress(req.user._id);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    progressData,
    'Player achievement progress metrics retrieved successfully'
  );
});

export default {
  getAchievements,
  getAchievementById,
  getMyUnlockedAchievements,
  getMyAchievementProgress,
};
