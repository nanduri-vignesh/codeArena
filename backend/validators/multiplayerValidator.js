import { body, param } from 'express-validator';

export const createRoomValidator = [
  body('gameMode')
    .optional()
    .isIn(['Ranked', 'Casual', 'Private', 'Practice'])
    .withMessage('Invalid game mode'),

  body('difficulty')
    .optional()
    .isIn(['EASY', 'MEDIUM', 'HARD', 'EXPERT', 'RADIANT'])
    .withMessage('Invalid difficulty level'),

  body('programmingLanguage')
    .optional()
    .isString()
    .withMessage('Programming language must be a string'),
];

export const joinRoomValidator = [
  body('roomId')
    .notEmpty()
    .withMessage('Room ID is required to join private match'),
];

export const matchIdValidator = [
  param('id')
    .notEmpty()
    .withMessage('Match ID parameter is required'),
];

export default {
  createRoomValidator,
  joinRoomValidator,
  matchIdValidator,
};
