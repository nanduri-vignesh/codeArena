import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import STATUS_CODES from '../constants/statusCodes.js';
import dailyChallengeService from '../services/dailyChallengeService.js';

export const getDailyChallenges = asyncHandler(async (req, res) => {
  const challenges = await dailyChallengeService.getActiveDailyChallenges();
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    challenges,
    'Active daily challenges retrieved successfully'
  );
});

export const getMyDailyChallenges = asyncHandler(async (req, res) => {
  const userChallenges = await dailyChallengeService.assignDailyChallengesToUser(req.user._id);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    userChallenges,
    'Player assigned daily challenges retrieved successfully'
  );
});

export const getMyChallengeHistory = asyncHandler(async (req, res) => {
  const history = await dailyChallengeService.getUserChallengeHistory(req.user._id);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    history,
    'Player daily challenge history retrieved successfully'
  );
});

export const claimDailyChallengeReward = asyncHandler(async (req, res) => {
  const result = await dailyChallengeService.claimDailyChallengeReward(req.user._id, req.params.id);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    result,
    'Daily challenge reward claimed successfully'
  );
});

export default {
  getDailyChallenges,
  getMyDailyChallenges,
  getMyChallengeHistory,
  claimDailyChallengeReward,
};
