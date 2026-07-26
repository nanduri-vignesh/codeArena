/**
 * @swagger
 * tags:
 *   name: System
 *   description: Health and system diagnostics
 */
import { Router } from 'express';
import { getHealth } from '../controllers/healthController.js';

const router = Router();

/**
 * @swagger
 * /health:
 *   get:
 *     summary: System Health Check
 *     description: Returns comprehensive server diagnostics including MongoDB, Gemini AI, Socket.IO status, memory, CPU, uptime, and version.
 *     tags: [System]
 *     responses:
 *       200:
 *         description: Server is healthy and operational
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Server is healthy and operational
 *                 data:
 *                   type: object
 *                   properties:
 *                     status:
 *                       type: string
 *                       example: healthy
 *                     version:
 *                       type: string
 *                       example: '1.0.0'
 *                     uptime:
 *                       type: object
 *                     services:
 *                       type: object
 *                     memory:
 *                       type: object
 *                     cpu:
 *                       type: object
 */
router.get('/', getHealth);

export default router;
