import { Router } from 'express';
import {
  startBattle,
  submitAnswer,
  skipQuestion,
  getHint,
  endBattle,
  getBattleById,
  getBattleHistory,
} from '../controllers/battleController.js';
import {
  startBattleValidator,
  submitAnswerValidator,
  skipQuestionValidator,
  hintValidator,
  endBattleValidator,
} from '../validators/battleValidator.js';
import validate from '../middleware/validate.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Battle Engine
 *   description: Real-time 1v1 AI and multiplayer coding battle engine
 */

/**
 * @swagger
 * /battles/start:
 *   post:
 *     summary: Initialize a new coding battle
 *     tags: [Battle Engine]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               mode: { type: string, example: 'AI', enum: [Practice, AI, Ranked, Multiplayer] }
 *               difficulty: { type: string, example: 'MEDIUM', enum: [EASY, MEDIUM, HARD, EXPERT, RADIANT] }
 *               programmingLanguage: { type: string, example: 'javascript' }
 *     responses:
 *       201:
 *         description: Battle initialized successfully
 */
router.post('/start', protect, startBattleValidator, validate, startBattle);

/**
 * @swagger
 * /battles/submit:
 *   post:
 *     summary: Submit answer for current question
 *     tags: [Battle Engine]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [battleId, answer]
 *             properties:
 *               battleId: { type: string }
 *               questionId: { type: string }
 *               answer: { type: string, example: 'A' }
 *               timeRemaining: { type: integer, example: 25 }
 *     responses:
 *       200:
 *         description: Answer scored & next question loaded
 */
router.post('/submit', protect, submitAnswerValidator, validate, submitAnswer);

/**
 * @swagger
 * /battles/skip:
 *   post:
 *     summary: Skip current question
 *     tags: [Battle Engine]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [battleId]
 *             properties:
 *               battleId: { type: string }
 *     responses:
 *       200:
 *         description: Question skipped
 */
router.post('/skip', protect, skipQuestionValidator, validate, skipQuestion);

/**
 * @swagger
 * /battles/hint:
 *   post:
 *     summary: Request hint for current question
 *     tags: [Battle Engine]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [battleId]
 *             properties:
 *               battleId: { type: string }
 *     responses:
 *       200:
 *         description: Hint provided with penalty
 */
router.post('/hint', protect, hintValidator, validate, getHint);

/**
 * @swagger
 * /battles/end:
 *   post:
 *     summary: Finalize active battle & apply XP/Coins/Rank updates
 *     tags: [Battle Engine]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [battleId]
 *             properties:
 *               battleId: { type: string }
 *     responses:
 *       200:
 *         description: Battle finalized & user progress updated
 */
router.post('/end', protect, endBattleValidator, validate, endBattle);

/**
 * @swagger
 * /battles/history:
 *   get:
 *     summary: Retrieve user's battle history
 *     tags: [Battle Engine]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Battle history retrieved
 */
router.get('/history', protect, getBattleHistory);

/**
 * @swagger
 * /battles/{id}:
 *   get:
 *     summary: Retrieve specific battle session details
 *     tags: [Battle Engine]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Battle session details retrieved
 */
router.get('/:id', protect, getBattleById);

export default router;
