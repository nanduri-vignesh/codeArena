import { param } from 'express-validator';

export const getAchievementByIdValidator = [
  param('id')
    .notEmpty()
    .withMessage('Achievement ID parameter is required'),
];

export default { getAchievementByIdValidator };
