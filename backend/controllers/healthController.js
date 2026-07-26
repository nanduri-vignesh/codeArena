import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import STATUS_CODES from '../constants/statusCodes.js';
import MESSAGES from '../constants/messages.js';
import { getHealthMetrics } from '../services/healthService.js';

export const getHealth = asyncHandler(async (req, res) => {
  const metrics = getHealthMetrics();
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    metrics,
    MESSAGES.SUCCESS.HEALTH_OK
  );
});

export default { getHealth };
