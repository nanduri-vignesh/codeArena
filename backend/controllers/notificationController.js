import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import STATUS_CODES from '../constants/statusCodes.js';
import notificationService from '../services/notificationService.js';

export const getNotifications = asyncHandler(async (req, res) => {
  const data = await notificationService.getUserNotifications(req.user._id, req.query);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    data,
    'Notifications retrieved successfully'
  );
});

export const getUnreadNotifications = asyncHandler(async (req, res) => {
  const notifications = await notificationService.getUnreadNotifications(req.user._id);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    notifications,
    'Unread notifications retrieved successfully'
  );
});

export const getUnreadCount = asyncHandler(async (req, res) => {
  const count = await notificationService.getUnreadCount(req.user._id);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    { unreadCount: count },
    'Unread notification count retrieved successfully'
  );
});

export const markAsRead = asyncHandler(async (req, res) => {
  const notification = await notificationService.markAsRead(req.user._id, req.params.id);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    notification,
    'Notification marked as read successfully'
  );
});

export const markAllAsRead = asyncHandler(async (req, res) => {
  const result = await notificationService.markAllAsRead(req.user._id);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    result,
    'All notifications marked as read successfully'
  );
});

export const deleteNotification = asyncHandler(async (req, res) => {
  const result = await notificationService.deleteNotification(req.user._id, req.params.id);
  return ApiResponse.send(
    res,
    STATUS_CODES.OK,
    result,
    'Notification deleted successfully'
  );
});

export default {
  getNotifications,
  getUnreadNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
};
