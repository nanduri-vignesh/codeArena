import { Router } from 'express';
import {
  getGlobalLeaderboard,
  getDailyLeaderboard,
  getWeeklyLeaderboard,
  getMonthlyLeaderboard,
  getSeasonalLeaderboard,
  getPlayerRank,
} from '../controllers/leaderboardController.js';
import { getLeaderboardValidator } from '../validators/leaderboardValidator.js';
import validate from '../middleware/validate.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Leaderboards
 *   description: Global, Daily, Weekly, Monthly, and Seasonal player rankings
 */

/**
 * @swagger
 * /leaderboards/global:
 *   get:
 *     summary: Retrieve Global player rankings
 *     tags: [Leaderboards]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *       - in: query
 *         name: sort
 *         schema: { type: string, enum: [xp, wins, winRate, highestScore, longestCombo, accuracy], default: xp }
 *       - in: query
 *         name: order
 *         schema: { type: string, enum: [asc, desc], default: desc }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *       - in: query
 *         name: rank
 *         schema: { type: string }
 *       - in: query
 *         name: country
 *         schema: { type: string }
 *       - in: query
 *         name: language
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Global rankings retrieved successfully
 */
router.get('/global', getLeaderboardValidator, validate, getGlobalLeaderboard);

/**
 * @swagger
 * /leaderboards/daily:
 *   get:
 *     summary: Retrieve Daily player rankings
 *     tags: [Leaderboards]
 *     responses:
 *       200:
 *         description: Daily rankings retrieved successfully
 */
router.get('/daily', getLeaderboardValidator, validate, getDailyLeaderboard);

/**
 * @swagger
 * /leaderboards/weekly:
 *   get:
 *     summary: Retrieve Weekly player rankings
 *     tags: [Leaderboards]
 *     responses:
 *       200:
 *         description: Weekly rankings retrieved successfully
 */
router.get('/weekly', getLeaderboardValidator, validate, getWeeklyLeaderboard);

/**
 * @swagger
 * /leaderboards/monthly:
 *   get:
 *     summary: Retrieve Monthly player rankings
 *     tags: [Leaderboards]
 *     responses:
 *       200:
 *         description: Monthly rankings retrieved successfully
 */
router.get('/monthly', getLeaderboardValidator, validate, getMonthlyLeaderboard);

/**
 * @swagger
 * /leaderboards/seasonal:
 *   get:
 *     summary: Retrieve Seasonal player rankings
 *     tags: [Leaderboards]
 *     responses:
 *       200:
 *         description: Seasonal rankings retrieved successfully
 */
router.get('/seasonal', getLeaderboardValidator, validate, getSeasonalLeaderboard);

/**
 * @swagger
 * /leaderboards/player/{id}:
 *   get:
 *     summary: Retrieve specific player rank card & position across categories
 *     tags: [Leaderboards]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *         description: User ID or Username
 *     responses:
 *       200:
 *         description: Player rank position card retrieved
 *       404:
 *         description: Player not found
 */
router.get('/player/:id', getPlayerRank);

export default router;
