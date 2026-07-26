import { body } from 'express-validator';

export const startBattleValidator = [
  body('mode')
    .optional()
    .isIn(['Practice', 'AI', 'Ranked', 'Multiplayer'])
    .withMessage('Game mode must be Practice, AI, Ranked, or Multiplayer'),

  body('difficulty')
    .optional()
    .isIn(['EASY', 'MEDIUM', 'HARD', 'EXPERT', 'RADIANT'])
    .withMessage('Difficulty must be EASY, MEDIUM, HARD, EXPERT, or RADIANT'),

  body('programmingLanguage')
    .optional()
    .isString()
    .withMessage('Programming language must be a string'),
];

export const submitAnswerValidator = [
  body('battleId')
    .notEmpty()
    .withMessage('Battle ID is required'),

  body('answer')
    .notEmpty()
    .withMessage('Answer is required'),
];

export const skipQuestionValidator = [
  body('battleId')
    .notEmpty()
    .withMessage('Battle ID is required'),
];

export const hintValidator = [
  body('battleId')
    .notEmpty()
    .withMessage('Battle ID is required'),
];

export const endBattleValidator = [
  body('battleId')
    .notEmpty()
    .withMessage('Battle ID is required'),
];

export default {
  startBattleValidator,
  submitAnswerValidator,
  skipQuestionValidator,
  hintValidator,
  endBattleValidator,
};
