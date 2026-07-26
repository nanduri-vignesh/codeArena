/**
 * @swagger
 * /system/health:
 *   get:
 *     summary: System Health Diagnostics (alternate endpoint)
 *     description: Returns the same comprehensive health check as /health.
 *     tags: [System]
 *     responses:
 *       200:
 *         description: Server is healthy and operational
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 */
import { Router } from 'express';
import { getHealth } from '../controllers/healthController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { getAnalyticsSnapshot } from '../services/analyticsService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import STATUS_CODES from '../constants/statusCodes.js';
import ROLES from '../constants/roles.js';

const router = Router();

// Public health endpoint
router.get('/health', getHealth);

/**
 * @swagger
 * /system/analytics:
 *   get:
 *     summary: Get full analytics snapshot (admin only)
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Analytics snapshot retrieved
 */
router.get('/analytics', protect, authorize(ROLES.ADMIN), asyncHandler(async (req, res) => {
  const analytics = await getAnalyticsSnapshot();
  return ApiResponse.send(res, STATUS_CODES.OK, analytics, 'Analytics snapshot retrieved successfully');
}));

export default router;
