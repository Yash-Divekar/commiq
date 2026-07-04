/**
 * User Service
 * Contains business logic for user operations
 * Bridges between API layer and repository layer
 */

import { User, CreateUserInput, UpdateUserInput } from '../types.js';
import { UserRepository } from '../repository/UserRepository.js';
import { validateEmail, validatePhone } from '../../../shared/utils/helpers.js';
import { HttpError } from '../../../shared/middleware/errorHandler.js';
import { logger } from '../../../shared/logger/logger.js';

export class UserService {
  constructor(private userRepository: UserRepository) {}

  /**
   * Create a new user with validation
   */
  async createUser(input: CreateUserInput): Promise<User> {
    // Validate required fields
    if (!input.email) {
      throw new HttpError(400, 'Email is required');
    }

    if (!validateEmail(input.email)) {
      throw new HttpError(400, 'Invalid email format');
    }

    // Check if email already exists
    const existingUser = await this.userRepository.findByEmail(input.email);
    if (existingUser) {
      throw new HttpError(409, 'Email already in use');
    }

    // Validate optional fields
    if (input.phone && !validatePhone(input.phone)) {
      throw new HttpError(400, 'Invalid phone format');
    }

    // Validate role if provided
    const validRoles = ['admin', 'manager', 'user'];
    if (input.role && !validRoles.includes(input.role)) {
      throw new HttpError(
        400,
        `Invalid role. Must be one of: ${validRoles.join(', ')}`
      );
    }

    // Validate status if provided
    const validStatuses = ['active', 'inactive', 'suspended'];
    if (input.status && !validStatuses.includes(input.status)) {
      throw new HttpError(
        400,
        `Invalid status. Must be one of: ${validStatuses.join(', ')}`
      );
    }

    return await this.userRepository.create(input);
  }

  /**
   * Get user by ID with validation
   */
  async getUserById(id: string): Promise<User> {
    if (!id) {
      throw new HttpError(400, 'User ID is required');
    }

    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new HttpError(404, 'User not found');
    }

    return user;
  }

  /**
   * Get user by email
   */
  async getUserByEmail(email: string): Promise<User> {
    if (!email) {
      throw new HttpError(400, 'Email is required');
    }

    if (!validateEmail(email)) {
      throw new HttpError(400, 'Invalid email format');
    }

    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new HttpError(404, 'User not found');
    }

    return user;
  }

  /**
   * Get user by Clerk ID
   */
  async getUserByClerkId(clerkId: string): Promise<User> {
    if (!clerkId) {
      throw new HttpError(400, 'Clerk ID is required');
    }

    const user = await this.userRepository.findByClerkId(clerkId);
    if (!user) {
      throw new HttpError(404, 'User not found');
    }

    return user;
  }

  /**
   * Get all users with pagination and filtering
   */
  async getAllUsers(
    page: number = 1,
    limit: number = 10,
    filters?: { role?: string; status?: string }
  ): Promise<{
    users: User[];
    total: number;
    page: number;
    limit: number;
    hasMore: boolean;
  }> {
    // Validate pagination params
    if (page < 1) {
      throw new HttpError(400, 'Page must be greater than 0');
    }

    if (limit < 1 || limit > 100) {
      throw new HttpError(400, 'Limit must be between 1 and 100');
    }

    // Validate filter values if provided
    if (filters?.role) {
      const validRoles = ['admin', 'manager', 'user'];
      if (!validRoles.includes(filters.role)) {
        throw new HttpError(
          400,
          `Invalid role filter. Must be one of: ${validRoles.join(', ')}`
        );
      }
    }

    if (filters?.status) {
      const validStatuses = ['active', 'inactive', 'suspended'];
      if (!validStatuses.includes(filters.status)) {
        throw new HttpError(
          400,
          `Invalid status filter. Must be one of: ${validStatuses.join(', ')}`
        );
      }
    }

    return await this.userRepository.findAll(page, limit, filters);
  }

  /**
   * Update user with validation
   */
  async updateUser(id: string, input: UpdateUserInput): Promise<User> {
    if (!id) {
      throw new HttpError(400, 'User ID is required');
    }

    // Verify user exists
    const existingUser = await this.userRepository.findById(id);
    if (!existingUser) {
      throw new HttpError(404, 'User not found');
    }

    // Validate email if being updated
    if (input.email) {
      if (!validateEmail(input.email)) {
        throw new HttpError(400, 'Invalid email format');
      }

      // Check if new email is already in use by another user
      const userWithEmail = await this.userRepository.findByEmail(input.email);
      if (userWithEmail && userWithEmail.id !== id) {
        throw new HttpError(409, 'Email already in use');
      }
    }

    // Validate phone if being updated
    if (input.phone && !validatePhone(input.phone)) {
      throw new HttpError(400, 'Invalid phone format');
    }

    // Validate role if being updated
    if (input.role) {
      const validRoles = ['admin', 'manager', 'user'];
      if (!validRoles.includes(input.role)) {
        throw new HttpError(
          400,
          `Invalid role. Must be one of: ${validRoles.join(', ')}`
        );
      }
    }

    // Validate status if being updated
    if (input.status) {
      const validStatuses = ['active', 'inactive', 'suspended'];
      if (!validStatuses.includes(input.status)) {
        throw new HttpError(
          400,
          `Invalid status. Must be one of: ${validStatuses.join(', ')}`
        );
      }
    }

    return await this.userRepository.update(id, input);
  }

  /**
   * Delete user with validation
   */
  async deleteUser(id: string): Promise<void> {
    if (!id) {
      throw new HttpError(400, 'User ID is required');
    }

    // Verify user exists
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new HttpError(404, 'User not found');
    }

    // Prevent deleting admin users (optional business logic)
    if (user.role === 'admin') {
      throw new HttpError(403, 'Cannot delete admin users');
    }

    const deleted = await this.userRepository.delete(id);
    if (!deleted) {
      throw new HttpError(500, 'Failed to delete user');
    }

    logger.info(`User deleted successfully: ${id}`);
  }

  /**
   * Bulk create users (for seeding)
   */
  async seedUsers(users: CreateUserInput[]): Promise<User[]> {
    if (!Array.isArray(users) || users.length === 0) {
      throw new HttpError(400, 'Users array is required and must not be empty');
    }

    if (users.length > 1000) {
      throw new HttpError(400, 'Cannot seed more than 1000 users at once');
    }

    // Validate each user before creating
    for (const user of users) {
      if (!user.email) {
        throw new HttpError(400, 'All users must have an email');
      }

      if (!validateEmail(user.email)) {
        throw new HttpError(400, `Invalid email format: ${user.email}`);
      }

      // Check if email already exists
      const existing = await this.userRepository.findByEmail(user.email);
      if (existing) {
        throw new HttpError(409, `Email already exists: ${user.email}`);
      }
    }

    return await this.userRepository.createBatch(users);
  }

  /**
   * Check if email is available
   */
  async isEmailAvailable(email: string): Promise<boolean> {
    if (!validateEmail(email)) {
      throw new HttpError(400, 'Invalid email format');
    }

    return !(await this.userRepository.existsByEmail(email));
  }

  /**
   * Get user count
   */
  async getUserCount(): Promise<number> {
    const result = await this.getAllUsers(1, 1);
    return result.total;
  }
}
