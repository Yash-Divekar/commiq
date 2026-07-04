import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './shared/config/env.js';
import { corsMiddleware } from './shared/middleware/cors.js';
import {
  errorHandler,
  notFoundHandler,
} from './shared/middleware/errorHandler.js';
import { logger } from './shared/logger/logger.js';
import { initializeDatabase, closeDatabase } from './shared/db/connection.js';
import { initializeSchema, seedDatabase } from './shared/db/schema.js';
import healthRoutes from './modules/health/routes/index.js';
import usersRoutes from './modules/users/routes/index.js';
import organizationsRoutes from './modules/organizations/routes/index.js';
import MetaService from './services/MetaService.js';
import templatesRoutes from './modules/templates/routes/index.js';
import campaignsRoutes from './modules/campaigns/routes/index.js';

const app = express();

// Security Middleware
app.use(helmet());

// Logging Middleware
app.use(morgan('combined'));

// CORS Middleware
app.use(corsMiddleware);

// Body Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use(healthRoutes);
app.use(usersRoutes);
app.use(organizationsRoutes);
app.use(MetaService.router());
app.use(templatesRoutes);
app.use(campaignsRoutes);

// 404 Handler
app.use(notFoundHandler);

// Error Handler (must be last)
app.use(errorHandler);

const PORT = env.PORT;

app.listen(PORT, async () => {
  try {
    // Initialize database connection
    await initializeDatabase();

    // Initialize database schema and create tables
    await initializeSchema();

    logger.info(`Server running on http://localhost:${PORT}`);
    logger.info(`Environment: ${env.NODE_ENV}`);
    logger.info(`Frontend URL: ${env.FRONTEND_URL}`);

    // Seed sample data if development
    if (env.NODE_ENV === 'development') {
      logger.info('Seeding sample user data...');
      await seedDatabase();
      logger.info('Sample data seeded successfully');
    }
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
});

// Handle unhandled errors
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', error);
  process.exit(1);
});
