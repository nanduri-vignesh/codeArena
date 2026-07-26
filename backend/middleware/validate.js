import { validationResult } from 'express-validator';
import ApiError from '../utils/ApiError.js';
import STATUS_CODES from '../constants/statusCodes.js';
import MESSAGES from '../constants/messages.js';

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map((err) => `${err.path || err.param}: ${err.msg}`);
    throw new ApiError(
      STATUS_CODES.BAD_REQUEST,
      MESSAGES.ERROR.VALIDATION_FAILED,
      errorMessages
    );
  }
  next();
};

export default validate;
