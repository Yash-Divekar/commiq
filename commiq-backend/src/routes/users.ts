/**
 * User Routes - API Layer
 * Handles HTTP requests/responses
 * Delegates business logic to UserService
 */

import { Router, Request, Response, NextFunction } from 'express';
import { UserService } from '../services/UserService.js';
import { UserRepository } from '../repositories/UserRepository.js';
import { getPool } from '../db/connection.js';
import { formatUserResponse } from '../utils/helpers.js';

const router = Router();

// Lazy initialization - will be set after database is ready
let userRepository: UserRepository;
let userService: UserService;

// Initialize on first use
function ensureInitialized() {
  if (!userRepository) {
    userRepository = new UserRepository(getPool());
    userService = new UserService(userRepository);
  }
}

/**
 * GET /api/v1/users
 * Get all users with pagination and filtering
 */
router.get('/api/v1/users', async (req: Request, res: Response, next: NextFunction) => {
  ensureInitialized();
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const role = req.query.role as string | undefined;
    const status = req.query.status as string | undefined;

    const result = await userService.getAllUsers(page, limit, { role, status });

    res.json({
      success: true,
      data: {
        users: result.users.map(formatUserResponse),
        pagination: {
          total: result.total,
          page: result.page,
          limit: result.limit,
          hasMore: result.hasMore,
        },
      },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/v1/users/:id
 * Get user by ID
 */
router.get(
  '/api/v1/users/:id',
  async (req: Request, res: Response, next: NextFunction) => {
    ensureInitialized();
    try {
      const user = await userService.getUserById(req.params.id);

      res.json({
        success: true,
        data: {
          user: formatUserResponse(user),
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/v1/users/email/:email
 * Get user by email
 */
router.get(
  '/api/v1/users/email/:email',
  async (req: Request, res: Response, next: NextFunction) => {
    ensureInitialized();
    try {
      const user = await userService.getUserByEmail(req.params.email);

      res.json({
        success: true,
        data: {
          user: formatUserResponse(user),
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/v1/users
 * Create a new user
 */
router.post(
  '/api/v1/users',
  async (req: Request, res: Response, next: NextFunction) => {
    ensureInitialized();
    try {
      const user = await userService.createUser(req.body);

      res.status(201).json({
        success: true,
        data: {
          user: formatUserResponse(user),
        },
        message: 'User created successfully',
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * PUT /api/v1/users/:id
 * Update user
 */
router.put(
  '/api/v1/users/:id',
  async (req: Request, res: Response, next: NextFunction) => {
    ensureInitialized();
    try {
      const user = await userService.updateUser(req.params.id, req.body);

      res.json({
        success: true,
        data: {
          user: formatUserResponse(user),
        },
        message: 'User updated successfully',
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * DELETE /api/v1/users/:id
 * Delete user
 */
router.delete(
  '/api/v1/users/:id',
  async (req: Request, res: Response, next: NextFunction) => {
    ensureInitialized();
    try {
      await userService.deleteUser(req.params.id);

      res.json({
        success: true,
        message: 'User deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/v1/users/seed
 * Seed database with sample users
 */
router.post(
  '/api/v1/users/seed',
  async (req: Request, res: Response, next: NextFunction) => {
    ensureInitialized();
    try {
      // Clear existing users
      await userRepository.deleteAll();

      // Create sample users
      const sampleUsers = [
        {
          email: 'admin@commiq.com',
          firstName: 'Admin',
          lastName: 'User',
          phone: '+1234567890',
          role: 'admin' as const,
          status: 'active' as const,
        },
        {
          email: 'manager@commiq.com',
          firstName: 'Manager',
          lastName: 'User',
          phone: '+0987654321',
          role: 'manager' as const,
          status: 'active' as const,
        },
        {
          email: 'user@commiq.com',
          firstName: 'Regular',
          lastName: 'User',
          phone: '+1122334455',
          role: 'user' as const,
          status: 'active' as const,
        },
      ];

      const users = await userService.seedUsers(sampleUsers);

      res.status(201).json({
        success: true,
        data: {
          users: users.map(formatUserResponse),
          count: users.length,
        },
        message: 'Database seeded successfully',
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/v1/users/check-email/:email
 * Check if email is available
 */
router.get(
  '/api/v1/users/check-email/:email',
  async (req: Request, res: Response, next: NextFunction) => {
    ensureInitialized();
    try {
      const available = await userService.isEmailAvailable(req.params.email);

      res.json({
        success: true,
        data: {
          email: req.params.email,
          available,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/v1/users/stats/count
 * Get total user count
 */
router.get(
  '/api/v1/users/stats/count',
  async (req: Request, res: Response, next: NextFunction) => {
    ensureInitialized();
    try {
      const count = await userService.getUserCount();

      res.json({
        success: true,
        data: {
          count,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
