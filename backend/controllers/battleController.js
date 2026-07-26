import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import STATUS_CODES from '../constants/statusCodes.js';
import battleService from '../services/battleService.js';

export const startBattle = asyncHandler(async (req, res) => {
  const { mode, difficulty, programmingLanguage } = req.body;
  const battle = await battleService.startBattle({
    userId: req.user._id,
    mode,
    difficulty,
    programmingLanguage,
  });

  return ApiResponse.send(
    res,
    STATUS_CODES.CREATED,
    battle,
    'Battle session initialized successfully'
  );
});

export const submitAnswer = asyncHandler(async (req, res) => {
  const { battleId, questionId, answer, timeRemaining } = req.body;
  const result = await battleService.submitAnswer({
    userId: req.user._id,
    battleId,
    questionId,
    answer,
    timeRemaining,
  });

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    result,
    'Answer processed successfully'
  );
});

export const skipQuestion = asyncHandler(async (req, res) => {
  const { battleId, questionId } = req.body;
  const battle = await battleService.skipQuestion({
    userId: req.user._id,
    battleId,
    questionId,
  });

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    battle,
    'Question skipped successfully'
  );
});

export const getHint = asyncHandler(async (req, res) => {
  const { battleId, questionId } = req.body;
  const hintData = await battleService.getHint({
    userId: req.user._id,
    battleId,
    questionId,
  });

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    hintData,
    'Hint retrieved successfully'
  );
});

export const endBattle = asyncHandler(async (req, res) => {
  const { battleId } = req.body;
  const completedBattle = await battleService.endBattle({
    userId: req.user._id,
    battleId,
  });

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    completedBattle,
    'Battle finalized successfully'
  );
});

export const getBattleById = asyncHandler(async (req, res) => {
  const battle = await battleService.getBattleById(req.user._id, req.params.id);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    battle,
    'Battle session retrieved successfully'
  );
});

export const getBattleHistory = asyncHandler(async (req, res) => {
  const { limit, page } = req.query;
  const history = await battleService.getBattleHistory(req.user._id, {
    limit: limit ? parseInt(limit, 10) : 20,
    page: page ? parseInt(page, 10) : 1,
  });

  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    history,
    'Battle history timeline retrieved successfully'
  );
});

export default {
  startBattle,
  submitAnswer,
  skipQuestion,
  getHint,
  endBattle,
  getBattleById,
  getBattleHistory,
};
