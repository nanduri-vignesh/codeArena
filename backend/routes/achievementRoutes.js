import { Router } from 'express';
import {
  getAchievements,
  getAchievementById,
  getMyUnlockedAchievements,
  getMyAchievementProgress,
} from '../controllers/achievementController.js';
import { getAchievementByIdValidator } from '../validators/achievementValidator.js';
import validate from '../middleware/validate.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Achievements & Rewards
 *   description: Automated achievement unlocking, progress tracking, badges, titles, and reward claims
 */

/**
 * @swagger
 * /achievements:
 *   get:
 *     summary: Retrieve all achievement definitions
 *     tags: [Achievements & Rewards]
 *     responses:
 *       200:
 *         description: Achievements definitions retrieved successfully
 */
router.get('/', getAchievements);

/**
 * @swagger
 * /achievements/me:
 *   get:
 *     summary: Retrieve current authenticated user's unlocked achievements, badges, and titles
 *     tags: [Achievements & Rewards]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Unlocked achievements retrieved successfully
 */
router.get('/me', protect, getMyUnlockedAchievements);

/**
 * @swagger
 * /achievements/progress:
 *   get:
 *     summary: Retrieve detailed achievement progress metrics (e.g. 74 / 100)
 *     tags: [Achievements & Rewards]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Progress metrics retrieved successfully
 */
router.get('/progress', protect, getMyAchievementProgress);

/**
 * @swagger
 * /achievements/{id}:
 *   get:
 *     summary: Retrieve single achievement definition by ID
 *     tags: [Achievements & Rewards]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Achievement details retrieved successfully
 *       404:
 *         description: Achievement not found
 */
router.get('/:id', getAchievementByIdValidator, validate, getAchievementById);

export default router;
