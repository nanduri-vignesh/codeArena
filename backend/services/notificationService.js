import { v4 as uuidv4 } from 'uuid';
import Notification from '../models/Notification.js';
import User from '../models/User.js';
import ApiError from '../utils/ApiError.js';
import STATUS_CODES from '../constants/statusCodes.js';
import notificationDispatcher from './notificationDispatcher.js';
import {
  notifyNotificationRead,
  notifyNotificationDeleted,
} from '../sockets/notificationSocket.js';
import {
  recordNotificationCreated,
  recordNotificationRead,
} from './notificationAnalytics.js';

// In-Memory Unread Count & Rate Limit Cache
const unreadCountCache = new Map();
const userRateLimitTracker = new Map(); // userId -> [{ timestamp }]
const MAX_NOTIFICATIONS_PER_MIN = 30;

export const clearUnreadCountCache = (userId) => {
  if (userId) unreadCountCache.delete(String(userId));
  else unreadCountCache.clear();
};

/**
 * Anti-Spam Rate Limiter Check
 */
const isRateLimited = (userId) => {
  const now = Date.now();
  const key = String(userId);
  const timestamps = userRateLimitTracker.get(key) || [];

  // Filter timestamps within last 60 seconds
  const recent = timestamps.filter((t) => now - t < 60000);
  recent.push(now);
  userRateLimitTracker.set(key, recent);

  return recent.length > MAX_NOTIFICATIONS_PER_MIN;
};

/**
 * Centralized Notification Creator
 */
export const createNotification = async ({
  userId,
  title,
  message,
  type = 'System',
  category = 'Gameplay',
  priority = 'Normal',
  icon = 'bell',
  data = {},
  groupId = null,
  expiresAt = null,
}) => {
  if (!userId || !title || !message) {
    throw new ApiError(STATUS_CODES.BAD_REQUEST, 'Missing required notification fields');
  }

  // 1. Check Rate Limit
  if (isRateLimited(userId)) {
    console.warn(`⚠️ Notification rate limit exceeded for user ${userId}. Dropping non-critical notification.`);
    return null;
  }

  // 2. Fetch User & Preferences
  const user = await User.findById(userId);
  if (!user) return null;

  const prefs = user.notificationPreferences || {};
  if (type === 'Achievement' && prefs.enableAchievements === false) return null;
  if (type === 'Reward' && prefs.enableRewards === false) return null;
  if (type === 'Battle' && prefs.enableBattles === false) return null;
  if (type === 'Daily Challenge' && prefs.enableDailyChallenges === false) return null;
  if (type === 'Leaderboard' && prefs.enableLeaderboards === false) return null;
  if (type === 'System' && prefs.enableSystem === false) return null;

  // 3. Deduplication Check (Same title & user within last 10s)
  const recentDuplicate = await Notification.findOne({
    userId,
    title,
    deletedAt: null,
    createdAt: { $gte: new Date(Date.now() - 10000) },
  });

  if (recentDuplicate) {
    return recentDuplicate;
  }

  const notificationId = `notif_${Date.now()}_${uuidv4().substring(0, 8)}`;

  // 4. Create Notification Document
  const notification = new Notification({
    notificationId,
    userId,
    title,
    message,
    type,
    category,
    priority,
    status: 'Delivered',
    icon,
    data,
    groupId,
    isRead: false,
    expiresAt: expiresAt || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // Default 30 days expiry
  });

  await notification.save();
  recordNotificationCreated();

  // 5. Invalidate Unread Count Cache
  clearUnreadCountCache(userId);

  // 6. Dispatch via Multi-Channel Dispatcher
  await notificationDispatcher.dispatchNotification(notification, prefs);

  return notification;
};

/**
 * GET Paginated Notifications with Filtering & Search
 */
export const getUserNotifications = async (
  userId,
  { type, category, priority, isRead, search, page = 1, limit = 20 }
) => {
  const pageNum = Math.max(1, parseInt(page, 10));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10)));

  const query = { userId, deletedAt: null };

  if (type) query.type = type;
  if (category) query.category = category;
  if (priority) query.priority = priority;

  if (isRead !== undefined && isRead !== null && isRead !== '') {
    query.isRead = String(isRead) === 'true';
  }

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { message: { $regex: search, $options: 'i' } },
    ];
  }

  const total = await Notification.countDocuments(query);
  const notifications = await Notification.find(query)
    .sort({ createdAt: -1 })
    .skip((pageNum - 1) * limitNum)
    .limit(limitNum);

  return {
    total,
    page: pageNum,
    limit: limitNum,
    totalPages: Math.ceil(total / limitNum),
    notifications,
  };
};

/**
 * GET Unread Notifications
 */
export const getUnreadNotifications = async (userId) => {
  return await Notification.find({
    userId,
    isRead: false,
    deletedAt: null,
  }).sort({ createdAt: -1 });
};

/**
 * GET Cached Unread Count
 */
export const getUnreadCount = async (userId) => {
  const key = String(userId);
  if (unreadCountCache.has(key)) {
    return unreadCountCache.get(key);
  }

  const count = await Notification.countDocuments({
    userId,
    isRead: false,
    deletedAt: null,
  });

  unreadCountCache.set(key, count);
  return count;
};

/**
 * PATCH Mark Single Notification as Read (Strict User Scoping)
 */
export const markAsRead = async (userId, notificationId) => {
  const notification = await Notification.findOne({
    $or: [{ notificationId }, { _id: notificationId }],
    userId,
    deletedAt: null,
  });

  if (!notification) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, 'Notification not found or unauthorized');
  }

  if (!notification.isRead) {
    notification.isRead = true;
    notification.readAt = new Date();
    notification.status = 'Read';
    await notification.save();

    recordNotificationRead();
    clearUnreadCountCache(userId);
    notifyNotificationRead(userId, notification.notificationId);
  }

  return notification;
};

/**
 * PATCH Mark All Notifications as Read
 */
export const markAllAsRead = async (userId) => {
  const result = await Notification.updateMany(
    { userId, isRead: false, deletedAt: null },
    { $set: { isRead: true, readAt: new Date(), status: 'Read' } }
  );

  clearUnreadCountCache(userId);
  return { modifiedCount: result.modifiedCount };
};

/**
 * DELETE Soft Delete Notification (Strict User Scoping)
 */
export const deleteNotification = async (userId, notificationId) => {
  const notification = await Notification.findOne({
    $or: [{ notificationId }, { _id: notificationId }],
    userId,
    deletedAt: null,
  });

  if (!notification) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, 'Notification not found or unauthorized');
  }

  notification.deletedAt = new Date();
  await notification.save();

  clearUnreadCountCache(userId);
  notifyNotificationDeleted(userId, notification.notificationId);

  return { success: true, notificationId: notification.notificationId };
};

/**
 * Cleanup Expired Notifications Scheduler Hook
 */
export const cleanupExpiredNotifications = async () => {
  const now = new Date();
  const result = await Notification.updateMany(
    { expiresAt: { $lte: now }, status: { $ne: 'Expired' } },
    { $set: { status: 'Expired' } }
  );
  console.log(`🧹 Cleaned up ${result.modifiedCount} expired notifications.`);
  return result;
};

export default {
  createNotification,
  getUserNotifications,
  getUnreadNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  cleanupExpiredNotifications,
  clearUnreadCountCache,
};
