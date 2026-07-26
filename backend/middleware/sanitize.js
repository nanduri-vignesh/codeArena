import mongoSanitize from 'express-mongo-sanitize';
import hpp from 'hpp';

export const sanitizeMiddleware = [
  // Prevent NoSQL query injection (strips out $ and . operators)
  mongoSanitize({
    replaceWith: '_',
  }),

  // Prevent HTTP Parameter Pollution
  hpp({
    whitelist: ['sort', 'page', 'limit', 'category', 'difficulty'],
  }),
];

export default sanitizeMiddleware;
