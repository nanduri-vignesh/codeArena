import rateLimit from 'express-rate-limit';
import STATUS_CODES from '../constants/statusCodes.js';
import MESSAGES from '../constants/messages.js';

export const globalRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // Limit each IP to 200 requests per 15 minutes
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: MESSAGES.ERROR.TOO_MANY_REQUESTS,
    errors: ['Rate limit exceeded. Please try again later.'],
  },
  statusCode: STATUS_CODES.TOO_MANY_REQUESTS,
});

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 15, // Limit auth attempts (login/register) to 15 per 15 minutes
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: MESSAGES.ERROR.TOO_MANY_REQUESTS,
    errors: ['Too many login/register attempts. Please wait 15 minutes.'],
  },
  statusCode: STATUS_CODES.TOO_MANY_REQUESTS,
});

export default globalRateLimiter;
