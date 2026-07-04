/**
 * User Routes
 * Defines all routes for user operations
 */

import { Router } from 'express';
import {
  getAllUsers,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
  deleteUser,
  seedUsers,
  checkEmailAvailability,
  getUserCount,
} from '../controller/UserController.js';

const router = Router();

// User CRUD operations
router.get('/api/v1/users', getAllUsers);
router.get('/api/v1/users/:id', getUserById);
router.get('/api/v1/users/email/:email', getUserByEmail);
router.post('/api/v1/users', createUser);
router.put('/api/v1/users/:id', updateUser);
router.delete('/api/v1/users/:id', deleteUser);

// User utilities
router.post('/api/v1/users/seed', seedUsers);
router.get('/api/v1/users/check-email/:email', checkEmailAvailability);
router.get('/api/v1/users/stats/count', getUserCount);

export default router;
