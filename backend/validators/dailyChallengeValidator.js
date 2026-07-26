import { param } from 'express-validator';

export const claimDailyChallengeValidator = [
  param('id')
    .notEmpty()
    .withMessage('Challenge ID parameter is required'),
];

export default { claimDailyChallengeValidator };
