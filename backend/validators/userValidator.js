import { body } from 'express-validator';

export const updateProfileValidator = [
  body('username')
    .optional()
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers, and underscores'),

  body('avatar')
    .optional()
    .trim()
    .isString()
    .withMessage('Avatar must be a valid string'),

  body('bio')
    .optional()
    .trim()
    .isLength({ max: 250 })
    .withMessage('Bio cannot exceed 250 characters'),

  body('country')
    .optional()
    .trim()
    .isString()
    .withMessage('Country must be a valid string'),

  body('favoriteProgrammingLanguage')
    .optional()
    .trim()
    .isString()
    .withMessage('Favorite programming language must be a valid string'),
];

export default { updateProfileValidator };
