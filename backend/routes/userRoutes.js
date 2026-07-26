import { Router } from 'express';
import {
  getMe,
  updateMe,
  getStats,
  getHistory,
  getPublicProfile,
} from '../controllers/userController.js';
import { updateProfileValidator } from '../validators/userValidator.js';
import validate from '../middleware/validate.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: User Management
 *   description: Player profile, stats, battle history, and public gamer cards
 */

/**
 * @swagger
 * /users/me:
 *   get:
 *     summary: Retrieve current authenticated user profile
 *     tags: [User Management]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get('/me', protect, getMe);

/**
 * @swagger
 * /users/me:
 *   put:
 *     summary: Update profile information (username, avatar, bio, country, favorite language)
 *     tags: [User Management]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username: { type: string, example: 'AlphaCoder_X' }
 *               avatar: { type: string, example: 'https://codearena.gg/avatar.png' }
 *               bio: { type: string, example: 'Competitive algorithm architect.' }
 *               country: { type: string, example: '🇮🇳 India' }
 *               favoriteProgrammingLanguage: { type: string, example: 'C++' }
 *     responses:
 *       200:
 *         description: Profile updated successfully
 *       400:
 *         description: Validation error
 *       409:
 *         description: Username is already taken
 */
router.put('/me', protect, updateProfileValidator, validate, updateMe);

/**
 * @swagger
 * /users/stats:
 *   get:
 *     summary: Retrieve detailed player performance metrics
 *     tags: [User Management]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Performance metrics retrieved
 */
router.get('/stats', protect, getStats);

/**
 * @swagger
 * /users/history:
 *   get:
 *     summary: Retrieve battle match timeline history
 *     tags: [User Management]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *     responses:
 *       200:
 *         description: Match history timeline retrieved
 */
router.get('/history', protect, getHistory);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Retrieve sanitized public player card by ID or Username
 *     tags: [User Management]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *         description: User ID or Username
 *     responses:
 *       200:
 *         description: Public profile card retrieved
 *       404:
 *         description: User not found
 */
router.get('/:id', getPublicProfile);

export default router;
