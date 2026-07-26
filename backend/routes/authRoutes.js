import { Router } from 'express';
import {
  register,
  login,
  logout,
  getProfile,
  updateProfile,
  refreshToken,
} from '../controllers/authController.js';
import {
  registerValidator,
  loginValidator,
  updateProfileValidator,
} from '../validators/authValidator.js';
import validate from '../middleware/validate.js';
import { protect } from '../middleware/authMiddleware.js';
import { authRateLimiter } from '../middleware/rateLimiter.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Authentication
 *   description: User registration, login, logout, token refresh, and profile management
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [username, email, password]
 *             properties:
 *               username: { type: string, example: 'Vignesh_Dev' }
 *               email: { type: string, example: 'vignesh@codearena.gg' }
 *               password: { type: string, example: 'CyberCode2026!' }
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Validation failed
 *       409:
 *         description: Duplicate username or email
 */
router.post('/register', authRateLimiter, registerValidator, validate, register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Authenticate user & obtain JWT tokens
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, example: 'vignesh@codearena.gg' }
 *               password: { type: string, example: 'CyberCode2026!' }
 *     responses:
 *       200:
 *         description: User authenticated successfully
 *       401:
 *         description: Invalid credentials
 */
router.post('/login', authRateLimiter, loginValidator, validate, login);

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Invalidate refresh token & clear auth cookies
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logged out successfully
 */
router.post('/logout', protect, logout);

/**
 * @swagger
 * /auth/profile:
 *   get:
 *     summary: Retrieve authenticated user profile
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile retrieved successfully
 *       401:
 *         description: Unauthorized access
 */
router.get('/profile', protect, getProfile);

/**
 * @swagger
 * /auth/profile:
 *   put:
 *     summary: Update user profile (username & avatar)
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username: { type: string, example: 'Vignesh_Architect' }
 *               avatar: { type: string, example: 'https://codearena.gg/avatar2.png' }
 *     responses:
 *       200:
 *         description: Profile updated successfully
 *       409:
 *         description: Username is already taken
 */
router.put('/profile', protect, updateProfileValidator, validate, updateProfile);

/**
 * @swagger
 * /auth/refresh-token:
 *   post:
 *     summary: Rotate refresh token & issue new access token
 *     tags: [Authentication]
 *     responses:
 *       200:
 *         description: Token refreshed successfully
 *       401:
 *         description: Refresh token invalid or expired
 */
router.post('/refresh-token', refreshToken);

export default router;
