import { Router } from 'express';
import {
  getDailyChallenges,
  getMyDailyChallenges,
  getMyChallengeHistory,
  claimDailyChallengeReward,
} from '../controllers/dailyChallengeController.js';
import { claimDailyChallengeValidator } from '../validators/dailyChallengeValidator.js';
import validate from '../middleware/validate.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Daily Challenges
 *   description: Daily coding challenge assignments, progress tracking, and reward claims
 */

/**
 * @swagger
 * /daily-challenges:
 *   get:
 *     summary: Retrieve active daily challenge definitions for today
 *     tags: [Daily Challenges]
 *     responses:
 *       200:
 *         description: Active daily challenges retrieved successfully
 */
router.get('/', getDailyChallenges);

/**
 * @swagger
 * /daily-challenges/me:
 *   get:
 *     summary: Retrieve current authenticated user's assigned daily challenges & live progress
 *     tags: [Daily Challenges]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Assigned daily challenges & live progress retrieved
 */
router.get('/me', protect, getMyDailyChallenges);

/**
 * @swagger
 * /daily-challenges/history:
 *   get:
 *     summary: Retrieve user's historical completed and claimed daily challenges
 *     tags: [Daily Challenges]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Challenge history retrieved
 */
router.get('/history', protect, getMyChallengeHistory);

/**
 * @swagger
 * /daily-challenges/{id}/claim:
 *   post:
 *     summary: Claim XP, Coins, Badge, and Title rewards for a completed daily challenge
 *     tags: [Daily Challenges]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *         description: Challenge ID to claim
 *     responses:
 *       200:
 *         description: Challenge rewards claimed successfully
 *       400:
 *         description: Challenge not completed yet
 *       409:
 *         description: Reward already claimed
 */
router.post('/:id/claim', protect, claimDailyChallengeValidator, validate, claimDailyChallengeReward);

export default router;
