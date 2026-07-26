import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import env, { validateEnv } from './config/env.js';
import corsOptions from './config/cors.js';
import logger from './config/logger.js';
import setupSwagger from './config/swagger.js';
import requestIdMiddleware from './middleware/requestId.js';
import globalRateLimiter from './middleware/rateLimiter.js';
import sanitizeMiddleware from './middleware/sanitize.js';
import { notFoundHandler, errorHandler } from './middleware/errorMiddleware.js';
import apiV1Routes from './routes/index.js';

// 1. Validate environment variables before startup
validateEnv();

const app = express();

// 2. Security HTTP headers via Helmet
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:', 'https:'],
      },
    },
    crossOriginEmbedderPolicy: false,
  })
);

// 3. CORS configuration
app.use(cors(corsOptions));

// 4. Response Compression
app.use(compression());

// 5. Assign unique UUID Request ID to every request
app.use(requestIdMiddleware);

// 6. Custom Morgan Request Logger integrated with Winston
morgan.token('req-id', (req) => req.id || '-');
const morganFormat = ':remote-addr - :method :url :status :res[content-length] - :response-time ms [req-id: :req-id]';
app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) => logger.info(message.trim()),
    },
  })
);

// 7. Body Parsing Middlewares
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 8. Cookie Parser
app.use(cookieParser(env.COOKIE_SECRET));

// 9. NoSQL Injection & HPP Sanitization
app.use(sanitizeMiddleware);

// 10. Global Rate Limiter
app.use('/api', globalRateLimiter);

// 11. Swagger API Documentation Scaffolding
setupSwagger(app);

// 12. Mount Main API Router (/api/v1)
app.use('/api/v1', apiV1Routes);

// 13. Root Redirect / Welcome Route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to Code Arena AI Coding Battle API Server v1.0',
    documentation: '/api-docs',
    healthCheck: '/api/v1/health',
  });
});

// 14. 404 & Centralized Error Handler
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
