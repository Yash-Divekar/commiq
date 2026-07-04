// User model class for database operations

import { User, CreateUserInput, UpdateUserInput } from '../types/User.js';
import { query } from '../db/connection.js';
import { logger } from '../utils/logger.js';

/**
 * User Model
 * Handles all user-related database operations
 * Uses PostgreSQL for persistent storage
 */

class UserModel {
  /**
   * Create a new user
   */
  async create(input: CreateUserInput): Promise<User> {
    try {
      const result = await query(
        `INSERT INTO users (email, firstName, lastName, phone, role, clerkId)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING *`,
        [
          input.email,
          input.firstName,
          input.lastName,
          input.phone || null,
          input.role || 'user',
          input.clerkId || null,
        ]
      );

      return this.mapRowToUser(result.rows[0]);
    } catch (error) {
      logger.error('Error creating user:', error);
      throw error;
    }
  }

  /**
   * Find user by ID
   */
  async findById(id: string): Promise<User | null> {
    try {
      const result = await query('SELECT * FROM users WHERE id = $1', [id]);
      return result.rows.length > 0
        ? this.mapRowToUser(result.rows[0])
        : null;
    } catch (error) {
      logger.error('Error finding user by ID:', error);
      throw error;
    }
  }

  /**
   * Find user by email
   */
  async findByEmail(email: string): Promise<User | null> {
    try {
      const result = await query(
        'SELECT * FROM users WHERE email = $1',
        [email]
      );
      return result.rows.length > 0
        ? this.mapRowToUser(result.rows[0])
        : null;
    } catch (error) {
      logger.error('Error finding user by email:', error);
      throw error;
    }
  }

  /**
   * Find user by Clerk ID
   */
  async findByClerkId(clerkId: string): Promise<User | null> {
    try {
      const result = await query(
        'SELECT * FROM users WHERE clerkId = $1',
        [clerkId]
      );
      return result.rows.length > 0
        ? this.mapRowToUser(result.rows[0])
        : null;
    } catch (error) {
      logger.error('Error finding user by Clerk ID:', error);
      throw error;
    }
  }

  /**
   * Get all users with pagination
   */
  async findAll(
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
    try {
      let whereClause = '';
      const params: any[] = [];
      let paramCount = 1;

      if (filters?.role) {
        whereClause += `role = $${paramCount++}`;
        params.push(filters.role);
      }

      if (filters?.status) {
        if (whereClause) {
          whereClause += ' AND ';
        }
        whereClause += `status = $${paramCount++}`;
        params.push(filters.status);
      }

      const whereSQL = whereClause ? `WHERE ${whereClause}` : '';

      // Get total count
      const countResult = await query(
        `SELECT COUNT(*) FROM users ${whereSQL}`,
        params
      );
      const total = parseInt(countResult.rows[0].count, 10);

      // Get paginated results
      const offset = (page - 1) * limit;
      const result = await query(
        `SELECT * FROM users ${whereSQL}
         ORDER BY createdAt DESC
         LIMIT $${paramCount} OFFSET $${paramCount + 1}`,
        [...params, limit, offset]
      );

      return {
        users: result.rows.map((row) => this.mapRowToUser(row)),
        total,
        page,
        limit,
        hasMore: offset + limit < total,
      };
    } catch (error) {
      logger.error('Error finding all users:', error);
      throw error;
    }
  }

  /**
   * Update user
   */
  async update(id: string, input: UpdateUserInput): Promise<User | null> {
    try {
      const updates: string[] = [];
      const values: any[] = [];
      let paramCount = 1;

      if (input.firstName !== undefined) {
        updates.push(`firstName = $${paramCount++}`);
        values.push(input.firstName);
      }
      if (input.lastName !== undefined) {
        updates.push(`lastName = $${paramCount++}`);
        values.push(input.lastName);
      }
      if (input.phone !== undefined) {
        updates.push(`phone = $${paramCount++}`);
        values.push(input.phone);
      }
      if (input.avatar !== undefined) {
        updates.push(`avatar = $${paramCount++}`);
        values.push(input.avatar);
      }
      if (input.role !== undefined) {
        updates.push(`role = $${paramCount++}`);
        values.push(input.role);
      }
      if (input.status !== undefined) {
        updates.push(`status = $${paramCount++}`);
        values.push(input.status);
      }

      updates.push(`updatedAt = CURRENT_TIMESTAMP`);

      if (updates.length === 1) {
        // Only updatedAt was set, just return existing user
        return this.findById(id);
      }

      values.push(id);
      const updateSQL = `UPDATE users SET ${updates.join(', ')} WHERE id = $${paramCount} RETURNING *`;

      const result = await query(updateSQL, values);

      return result.rows.length > 0
        ? this.mapRowToUser(result.rows[0])
        : null;
    } catch (error) {
      logger.error('Error updating user:', error);
      throw error;
    }
  }

  /**
   * Delete user
   */
  async delete(id: string): Promise<boolean> {
    try {
      const result = await query('DELETE FROM users WHERE id = $1', [id]);
      return (result.rowCount ?? 0) > 0;
    } catch (error) {
      logger.error('Error deleting user:', error);
      throw error;
    }
  }

  /**
   * Check if email exists
   */
  async emailExists(email: string): Promise<boolean> {
    try {
      const result = await query(
        'SELECT id FROM users WHERE email = $1',
        [email]
      );
      return result.rows.length > 0;
    } catch (error) {
      logger.error('Error checking email existence:', error);
      throw error;
    }
  }

  /**
   * Update last login
   */
  async updateLastLogin(id: string): Promise<User | null> {
    try {
      const result = await query(
        'UPDATE users SET lastLogin = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *',
        [id]
      );
      return result.rows.length > 0
        ? this.mapRowToUser(result.rows[0])
        : null;
    } catch (error) {
      logger.error('Error updating last login:', error);
      throw error;
    }
  }

  /**
   * Get user count
   */
  async count(): Promise<number> {
    try {
      const result = await query('SELECT COUNT(*) FROM users');
      return parseInt(result.rows[0].count, 10);
    } catch (error) {
      logger.error('Error getting user count:', error);
      throw error;
    }
  }

  /**
   * Helper: Map database row to User object
   */
  private mapRowToUser(row: any): User {
    return {
      id: row.id,
      email: row.email,
      firstName: row.firstName,
      lastName: row.lastName,
      phone: row.phone,
      avatar: row.avatar,
      role: row.role,
      status: row.status,
      createdAt: new Date(row.createdAt),
      updatedAt: new Date(row.updatedAt),
      lastLogin: row.lastLogin ? new Date(row.lastLogin) : undefined,
      clerkId: row.clerkId,
    };
  }
}

// Export singleton instance
export const userModel = new UserModel();
export default UserModel;

