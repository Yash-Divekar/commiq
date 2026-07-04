/**
 * User Repository
 * Handles all database operations for Users
 * Pure data access layer - no business logic here
 */

import { Pool } from 'pg';
import { User, CreateUserInput, UpdateUserInput } from '../types.js';
import { generateId } from '../../../shared/utils/helpers.js';
import { logger } from '../../../shared/logger/logger.js';

export class UserRepository {
  constructor(private pool: Pool) {}

  /**
   * Create a new user in database
   */
  async create(input: CreateUserInput): Promise<User> {
    const query = `
      INSERT INTO users (id, email, first_name, last_name, phone, avatar, role, status, clerk_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
    `;

    const id = generateId();
    const values = [
      id,
      input.email,
      input.firstName,
      input.lastName,
      input.phone || null,
      input.avatar || null,
      input.role || 'user',
      input.status || 'active',
      input.clerkId || null,
    ];

    const result = await this.pool.query(query, values);
    logger.info(`✅ User created: ${input.email}`);
    return this.mapRowToUser(result.rows[0]);
  }

  /**
   * Find user by ID
   */
  async findById(id: string): Promise<User | null> {
    const query = 'SELECT * FROM users WHERE id = $1';
    const result = await this.pool.query(query, [id]);
    return result.rows.length > 0 ? this.mapRowToUser(result.rows[0]) : null;
  }

  /**
   * Find user by email
   */
  async findByEmail(email: string): Promise<User | null> {
    const query = 'SELECT * FROM users WHERE email = $1';
    const result = await this.pool.query(query, [email]);
    return result.rows.length > 0 ? this.mapRowToUser(result.rows[0]) : null;
  }

  /**
   * Find user by Clerk ID
   */
  async findByClerkId(clerkId: string): Promise<User | null> {
    const query = 'SELECT * FROM users WHERE clerk_id = $1';
    const result = await this.pool.query(query, [clerkId]);
    return result.rows.length > 0 ? this.mapRowToUser(result.rows[0]) : null;
  }

  /**
   * Find all users with pagination and filters
   */
  async findAll(
    page: number,
    limit: number,
    filters?: { role?: string; status?: string }
  ): Promise<{
    users: User[];
    total: number;
    page: number;
    limit: number;
    hasMore: boolean;
  }> {
    let query = 'SELECT * FROM users WHERE 1=1';
    const params: (string | number)[] = [];
    let paramCount = 1;

    if (filters?.role) {
      query += ` AND role = $${paramCount}`;
      params.push(filters.role);
      paramCount++;
    }

    if (filters?.status) {
      query += ` AND status = $${paramCount}`;
      params.push(filters.status);
      paramCount++;
    }

    // Get total count
    const countQuery = `SELECT COUNT(*) as count FROM users WHERE 1=1${
      filters?.role ? ` AND role = $1` : ''
    }${filters?.status ? ` AND status = ${filters?.role ? '$2' : '$1'}` : ''}`;

    const countResult = await this.pool.query(
      countQuery,
      filters?.role && filters?.status
        ? [filters.role, filters.status]
        : filters?.role || filters?.status
          ? [filters.role || filters.status]
          : []
    );

    const total = parseInt(countResult.rows[0].count, 10);

    // Add pagination
    query += ` ORDER BY created_at DESC LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
    params.push(limit, (page - 1) * limit);

    const result = await this.pool.query(query, params);
    const users = result.rows.map((row) => this.mapRowToUser(row));

    return {
      users,
      total,
      page,
      limit,
      hasMore: page * limit < total,
    };
  }

  /**
   * Update user
   */
  async update(id: string, input: UpdateUserInput): Promise<User> {
    const updates: string[] = [];
    const values: (string | null | boolean)[] = [];
    let paramCount = 1;

    if (input.email !== undefined) {
      updates.push(`email = $${paramCount}`);
      values.push(input.email);
      paramCount++;
    }
    if (input.firstName !== undefined) {
      updates.push(`first_name = $${paramCount}`);
      values.push(input.firstName);
      paramCount++;
    }
    if (input.lastName !== undefined) {
      updates.push(`last_name = $${paramCount}`);
      values.push(input.lastName);
      paramCount++;
    }
    if (input.phone !== undefined) {
      updates.push(`phone = $${paramCount}`);
      values.push(input.phone);
      paramCount++;
    }
    if (input.avatar !== undefined) {
      updates.push(`avatar = $${paramCount}`);
      values.push(input.avatar);
      paramCount++;
    }
    if (input.role !== undefined) {
      updates.push(`role = $${paramCount}`);
      values.push(input.role);
      paramCount++;
    }
    if (input.status !== undefined) {
      updates.push(`status = $${paramCount}`);
      values.push(input.status);
      paramCount++;
    }

    updates.push(`updated_at = $${paramCount}`);
    values.push(new Date().toISOString());
    paramCount++;

    values.push(id);

    const query = `
      UPDATE users 
      SET ${updates.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await this.pool.query(query, values);
    logger.info(`✅ User updated: ${id}`);
    return this.mapRowToUser(result.rows[0]);
  }

  /**
   * Delete user
   */
  async delete(id: string): Promise<boolean> {
    const query = 'DELETE FROM users WHERE id = $1';
    const result = await this.pool.query(query, [id]);
    const deleted = (result.rowCount ?? 0) > 0;

    if (deleted) {
      logger.info(`✅ User deleted: ${id}`);
    } else {
      logger.warn(`⚠️ User not found for deletion: ${id}`);
    }

    return deleted;
  }

  /**
   * Check if user exists by email
   */
  async existsByEmail(email: string): Promise<boolean> {
    const query = 'SELECT COUNT(*) as count FROM users WHERE email = $1';
    const result = await this.pool.query(query, [email]);
    return parseInt(result.rows[0].count, 10) > 0;
  }

  /**
   * Create multiple users (for seeding)
   */
  async createBatch(users: CreateUserInput[]): Promise<User[]> {
    const createdUsers: User[] = [];

    for (const user of users) {
      const created = await this.create(user);
      createdUsers.push(created);
    }

    logger.info(`✅ Created ${users.length} users`);
    return createdUsers;
  }

  /**
   * Map database row to User object
   */
  private mapRowToUser(row: any): User {
    return {
      id: row.id,
      email: row.email,
      firstName: row.first_name,
      lastName: row.last_name,
      phone: row.phone,
      avatar: row.avatar,
      role: row.role,
      status: row.status,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      lastLogin: row.last_login,
      clerkId: row.clerk_id,
    };
  }

  /**
   * Clear all users (development only)
   */
  async deleteAll(): Promise<number> {
    const query = 'DELETE FROM users';
    const result = await this.pool.query(query);
    return result.rowCount ?? 0;
  }
}
