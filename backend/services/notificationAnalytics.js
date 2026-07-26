/**
 * In-Memory Notification Analytics & Delivery Metrics Tracker
 */
const metrics = {
  totalCreated: 0,
  totalDelivered: 0,
  totalRead: 0,
  deliveryFailures: 0,
};

export const recordNotificationCreated = () => {
  metrics.totalCreated += 1;
};

export const recordNotificationDelivered = () => {
  metrics.totalDelivered += 1;
};

export const recordNotificationRead = () => {
  metrics.totalRead += 1;
};

export const recordDeliveryFailure = () => {
  metrics.deliveryFailures += 1;
};

export const getNotificationMetrics = () => {
  const readRate =
    metrics.totalDelivered > 0
      ? `${((metrics.totalRead / metrics.totalDelivered) * 100).toFixed(1)}%`
      : '0.0%';

  return {
    ...metrics,
    readRate,
  };
};

export default {
  recordNotificationCreated,
  recordNotificationDelivered,
  recordNotificationRead,
  recordDeliveryFailure,
  getNotificationMetrics,
};
