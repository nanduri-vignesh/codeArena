/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin-only operations and monitoring
 */
import { Router } from 'express';
import { protect, authorize } from '../middleware/authMiddleware.js';
import {
  getAdminDashboard, getAdminUsers, getAdminBattles, getAdminSystem,
  banUser, unbanUser, resetUserProgress, promoteUser, demoteUser,
  terminateMatch, getAdminLogs,
} from '../controllers/adminController.js';
import ROLES from '../constants/roles.js';

const router = Router();

// All admin routes require authentication + ADMIN role
router.use(protect, authorize(ROLES.ADMIN));

/**
 * @swagger
 * /admin/dashboard:
 *   get:
 *     summary: Get admin dashboard metrics
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard metrics retrieved
 */
router.get('/dashboard', getAdminDashboard);

/**
 * @swagger
 * /admin/users:
 *   get:
 *     summary: List all users (paginated)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 50 }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *       - in: query
 *         name: role
 *         schema: { type: string, enum: [USER, ADMIN] }
 *     responses:
 *       200:
 *         description: Users list retrieved
 */
router.get('/users', getAdminUsers);

/**
 * @swagger
 * /admin/battles:
 *   get:
 *     summary: List all battles (paginated)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 50 }
 *       - in: query
 *         name: status
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Battles list retrieved
 */
router.get('/battles', getAdminBattles);

/**
 * @swagger
 * /admin/system:
 *   get:
 *     summary: Get system overview (health + analytics)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: System overview retrieved
 */
router.get('/system', getAdminSystem);

/**
 * @swagger
 * /admin/logs:
 *   get:
 *     summary: Get admin audit logs (paginated)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: action
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Admin logs retrieved
 */
router.get('/logs', getAdminLogs);

/**
 * @swagger
 * /admin/users/{id}/ban:
 *   patch:
 *     summary: Ban a user
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: User banned successfully
 */
router.patch('/users/:id/ban', banUser);

/**
 * @swagger
 * /admin/users/{id}/unban:
 *   patch:
 *     summary: Unban a user
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: User unbanned successfully
 */
router.patch('/users/:id/unban', unbanUser);

/**
 * @swagger
 * /admin/users/{id}/reset:
 *   patch:
 *     summary: Reset user game progress
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: User progress reset successfully
 */
router.patch('/users/:id/reset', resetUserProgress);

/**
 * @swagger
 * /admin/users/{id}/promote:
 *   patch:
 *     summary: Promote user to admin
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: User promoted to admin
 */
router.patch('/users/:id/promote', promoteUser);

/**
 * @swagger
 * /admin/users/{id}/demote:
 *   patch:
 *     summary: Demote admin to user
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Admin demoted to user
 */
router.patch('/users/:id/demote', demoteUser);

/**
 * @swagger
 * /admin/matches/{matchId}/terminate:
 *   patch:
 *     summary: Force terminate a multiplayer match
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: matchId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Match terminated
 */
router.patch('/matches/:matchId/terminate', terminateMatch);

export default router;
