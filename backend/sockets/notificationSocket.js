/**
 * Socket.IO Real-Time Notification Event Hub
 */
let ioInstance = null;

export const registerNotificationSocketHandlers = (io, socket) => {
  ioInstance = io;

  socket.on('notification:subscribe', ({ userId }) => {
    socket.join(`user:${userId}`);
  });
};

export const notifyNewNotification = (userId, notification) => {
  if (ioInstance) {
    ioInstance.to(`user:${userId}`).emit('notification:new', {
      notificationId: notification.notificationId,
      title: notification.title,
      message: notification.message,
      type: notification.type,
      category: notification.category,
      priority: notification.priority,
      icon: notification.icon,
      data: notification.data,
      createdAt: notification.createdAt,
    });
  }
};

export const notifyNotificationRead = (userId, notificationId) => {
  if (ioInstance) {
    ioInstance.to(`user:${userId}`).emit('notification:read', {
      notificationId,
      timestamp: new Date(),
    });
  }
};

export const notifyNotificationDeleted = (userId, notificationId) => {
  if (ioInstance) {
    ioInstance.to(`user:${userId}`).emit('notification:deleted', {
      notificationId,
      timestamp: new Date(),
    });
  }
};

export default {
  registerNotificationSocketHandlers,
  notifyNewNotification,
  notifyNotificationRead,
  notifyNotificationDeleted,
};
