import { Router } from 'express';
import {
  createPrivateRoom,
  getMatchDetails,
  getMyMultiplayerHistory,
  getMultiplayerStats,
} from '../controllers/multiplayerController.js';
import {
  createRoomValidator,
  matchIdValidator,
} from '../validators/multiplayerValidator.js';
import validate from '../middleware/validate.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

// Protect all multiplayer routes (Requires Bearer Auth)
router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Multiplayer System
 *   description: Real-time 1v1 multiplayer rooms, matchmaking, and match history
 */

/**
 * @swagger
 * /multiplayer/room/create:
 *   post:
 *     summary: Create a private 1v1 multiplayer match room
 *     tags: [Multiplayer System]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               gameMode: { type: string, enum: [Ranked, Casual, Private], default: Private }
 *               difficulty: { type: string, enum: [EASY, MEDIUM, HARD, EXPERT, RADIANT], default: MEDIUM }
 *               programmingLanguage: { type: string, default: javascript }
 *     responses:
 *       201:
 *         description: Private match room created
 */
router.post('/room/create', createRoomValidator, validate, createPrivateRoom);

/**
 * @swagger
 * /multiplayer/match/{id}:
 *   get:
 *     summary: Retrieve multiplayer match state details
 *     tags: [Multiplayer System]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *         description: Room ID or Match ID
 *     responses:
 *       200:
 *         description: Match details retrieved successfully
 *       404:
 *         description: Match room not found
 */
router.get('/match/:id', matchIdValidator, validate, getMatchDetails);

/**
 * @swagger
 * /multiplayer/history:
 *   get:
 *     summary: Retrieve current authenticated user's multiplayer match history
 *     tags: [Multiplayer System]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Multiplayer history retrieved successfully
 */
router.get('/history', getMyMultiplayerHistory);

/**
 * @swagger
 * /multiplayer/metrics:
 *   get:
 *     summary: Retrieve real-time multiplayer performance analytics
 *     tags: [Multiplayer System]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Metrics retrieved successfully
 */
router.get('/metrics', getMultiplayerStats);

export default router;
