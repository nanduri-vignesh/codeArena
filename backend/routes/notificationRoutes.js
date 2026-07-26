import { Router } from 'express';
import {
  getNotifications,
  getUnreadNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} from '../controllers/notificationController.js';
import {
  getNotificationsValidator,
  notificationIdValidator,
} from '../validators/notificationValidator.js';
import validate from '../middleware/validate.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

// Protect all notification routes (Requires Bearer Auth)
router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Notifications
 *   description: Centralized user notification dispatching, filtering, and management
 */

/**
 * @swagger
 * /notifications:
 *   get:
 *     summary: Retrieve paginated notifications with filtering & search
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *       - in: query
 *         name: type
 *         schema: { type: string }
 *       - in: query
 *         name: category
 *         schema: { type: string }
 *       - in: query
 *         name: priority
 *         schema: { type: string }
 *       - in: query
 *         name: isRead
 *         schema: { type: boolean }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Notifications retrieved successfully
 */
router.get('/', getNotificationsValidator, validate, getNotifications);

/**
 * @swagger
 * /notifications/unread:
 *   get:
 *     summary: Retrieve all unread notifications for current player
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Unread notifications retrieved successfully
 */
router.get('/unread', getUnreadNotifications);

/**
 * @swagger
 * /notifications/count:
 *   get:
 *     summary: Retrieve unread notification count
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Unread notification count retrieved
 */
router.get('/count', getUnreadCount);

/**
 * @swagger
 * /notifications/{id}/read:
 *   patch:
 *     summary: Mark single notification as read
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Notification marked as read
 *       404:
 *         description: Notification not found
 */
router.patch('/:id/read', notificationIdValidator, validate, markAsRead);

/**
 * @swagger
 * /notifications/read-all:
 *   patch:
 *     summary: Mark all unread notifications as read for current player
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All notifications marked as read
 */
router.patch('/read-all', markAllAsRead);

/**
 * @swagger
 * /notifications/{id}:
 *   delete:
 *     summary: Soft-delete single notification
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Notification soft-deleted
 *       404:
 *         description: Notification not found
 */
router.delete('/:id', notificationIdValidator, validate, deleteNotification);

export default router;
