import { query, param } from 'express-validator';

export const getNotificationsValidator = [
  query('type')
    .optional()
    .isIn([
      'Achievement',
      'Reward',
      'Battle',
      'Daily Challenge',
      'Leaderboard',
      'Rank Promotion',
      'System',
      'Admin',
      'Multiplayer',
      'Tournament',
    ])
    .withMessage('Invalid notification type'),

  query('category')
    .optional()
    .isIn(['Gameplay', 'Rewards', 'Social', 'System', 'Security', 'Admin'])
    .withMessage('Invalid notification category'),

  query('priority')
    .optional()
    .isIn(['Low', 'Normal', 'High', 'Critical'])
    .withMessage('Invalid priority level'),

  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),

  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be an integer between 1 and 100'),
];

export const notificationIdValidator = [
  param('id')
    .notEmpty()
    .withMessage('Notification ID parameter is required'),
];

export default {
  getNotificationsValidator,
  notificationIdValidator,
};
