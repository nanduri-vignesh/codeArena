import { query } from 'express-validator';

export const getLeaderboardValidator = [
  query('type')
    .optional()
    .isIn(['Global', 'Daily', 'Weekly', 'Monthly', 'Seasonal', 'global', 'daily', 'weekly', 'monthly', 'seasonal'])
    .withMessage('Type must be Global, Daily, Weekly, Monthly, or Seasonal'),

  query('sort')
    .optional()
    .isIn(['xp', 'wins', 'winRate', 'highestScore', 'longestCombo', 'accuracy', 'score', 'combo', 'averageAccuracy'])
    .withMessage('Sort field must be xp, wins, winRate, highestScore, longestCombo, or accuracy'),

  query('order')
    .optional()
    .isIn(['asc', 'desc', 'ASC', 'DESC'])
    .withMessage('Order must be asc or desc'),

  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),

  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be an integer between 1 and 100'),
];

export default { getLeaderboardValidator };
