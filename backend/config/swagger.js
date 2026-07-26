import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import env from './env.js';

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Code Arena – AI Coding Battle API',
      version: '1.0.0',
      description: 'Production REST API for Code Arena online duels, user authentication, achievements, and leaderboard',
      contact: {
        name: 'Code Arena Engineering Team',
      },
    },
    servers: [
      {
        url: `http://localhost:${env.PORT}/api/v1`,
        description: 'Development Server (v1)',
      },
    ],
    tags: [
      { name: 'Authentication', description: 'Authentication and profile management' },
      { name: 'Battles', description: 'Battle lifecycle and question flow' },
      { name: 'Leaderboards', description: 'Leaderboard and ranking APIs' },
      { name: 'Achievements', description: 'Achievement definitions and progress' },
      { name: 'Daily Challenges', description: 'Daily challenge progression and generation' },
      { name: 'Notifications', description: 'User notifications' },
      { name: 'Multiplayer', description: 'Realtime match and matchmaking APIs' },
      { name: 'Admin', description: 'Admin-only operations and monitoring' },
      { name: 'Analytics', description: 'Admin analytics and reporting' },
      { name: 'System', description: 'Health and system diagnostics' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your Access Token in the format: Bearer <JWT>',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'string', example: '65b2f8a12b3c4d5e6f7a8b9c' },
            username: { type: 'string', example: 'Vignesh_Dev' },
            email: { type: 'string', example: 'vignesh@codearena.gg' },
            avatar: { type: 'string', example: 'https://codearena.gg/avatar.png' },
            level: { type: 'integer', example: 42 },
            xp: { type: 'integer', example: 8450 },
            coins: { type: 'integer', example: 12450 },
            wins: { type: 'integer', example: 186 },
            losses: { type: 'integer', example: 62 },
            streak: { type: 'integer', example: 7 },
            role: { type: 'string', example: 'USER' },
            isVerified: { type: 'boolean', example: false },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        ApiResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            message: { type: 'string', example: 'Operation completed successfully' },
            data: { type: 'object' },
          },
        },
        ApiError: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Validation failed' },
            errors: { type: 'array', items: { type: 'string' } },
          },
        },
      },
    },
  },
  apis: ['./routes/*.js', './controllers/*.js'],
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);

export const setupSwagger = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log(`📑 Swagger Documentation available at http://localhost:${env.PORT}/api-docs`);
};

export default setupSwagger;
