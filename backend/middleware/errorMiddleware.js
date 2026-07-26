import ApiError from '../utils/ApiError.js';
import STATUS_CODES from '../constants/statusCodes.js';
import MESSAGES from '../constants/messages.js';
import logger from '../config/logger.js';
import env from '../config/env.js';

export const notFoundHandler = (req, res, next) => {
  const error = new ApiError(
    STATUS_CODES.NOT_FOUND,
    `Route ${req.originalUrl} not found`
  );
  next(error);
};

export const errorHandler = (err, req, res, next) => {
  let error = err;

  if (!(error instanceof ApiError)) {
    const statusCode = error.statusCode || error.status || STATUS_CODES.INTERNAL_SERVER_ERROR;
    const message = error.message || MESSAGES.ERROR.INTERNAL_SERVER_ERROR;
    error = new ApiError(statusCode, message, error.errors || [], err.stack);
  }

  // Log error details
  logger.error(error.message, {
    requestId: req.id,
    statusCode: error.statusCode,
    route: req.originalUrl,
    method: req.method,
    stack: env.NODE_ENV === 'development' ? error.stack : undefined,
  });

  return res.status(error.statusCode).json({
    success: false,
    message: error.message,
    errors: error.errors.length > 0 ? error.errors : [error.message],
  });
};

export default errorHandler;
