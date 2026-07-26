import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import STATUS_CODES from '../constants/statusCodes.js';
import MESSAGES from '../constants/messages.js';
import userService from '../services/userService.js';

export const getMe = asyncHandler(async (req, res) => {
  const profile = await userService.getMyProfile(req.user._id);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    profile,
    'User profile retrieved successfully'
  );
});

export const updateMe = asyncHandler(async (req, res) => {
  const { username, avatar, bio, country, favoriteProgrammingLanguage } = req.body;
  const updatedUser = await userService.updateMyProfile(req.user._id, {
    username,
    avatar,
    bio,
    country,
    favoriteProgrammingLanguage,
  });

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    updatedUser,
    'User profile updated successfully'
  );
});

export const getStats = asyncHandler(async (req, res) => {
  const stats = await userService.getMyStats(req.user._id);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    stats,
    'User performance statistics retrieved successfully'
  );
});

export const getHistory = asyncHandler(async (req, res) => {
  const { limit, page } = req.query;
  const historyData = await userService.getMyHistory(req.user._id, {
    limit: limit ? parseInt(limit, 10) : 20,
    page: page ? parseInt(page, 10) : 1,
  });

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    historyData,
    'Battle history retrieved successfully'
  );
});

export const getPublicProfile = asyncHandler(async (req, res) => {
  const publicProfile = await userService.getPublicProfile(req.params.id);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    publicProfile,
    'Public player profile retrieved successfully'
  );
});

export default {
  getMe,
  updateMe,
  getStats,
  getHistory,
  getPublicProfile,
};
