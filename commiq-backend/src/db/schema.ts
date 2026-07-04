// Database schema initialization

import { query } from './connection.js';
import { logger } from '../utils/logger.js';

/**
 * Create users table if it doesn't exist
 */
export async function initializeSchema(): Promise<void> {
  try {
    // Create users table
    await query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email VARCHAR(255) UNIQUE NOT NULL,
        firstName VARCHAR(255) NOT NULL,
        lastName VARCHAR(255) NOT NULL,
        phone VARCHAR(20),
        avatar TEXT,
        role VARCHAR(50) NOT NULL DEFAULT 'user',
        status VARCHAR(50) NOT NULL DEFAULT 'active',
        clerkId VARCHAR(255) UNIQUE,
        createdAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        lastLogin TIMESTAMP WITH TIME ZONE
      )
    `);

    logger.info('✅ Users table created/verified');

    // Create index on email for faster lookups
    await query(`
      CREATE INDEX IF NOT EXISTS idx_users_email ON users(email)
    `);

    // Create index on clerkId for auth integration
    await query(`
      CREATE INDEX IF NOT EXISTS idx_users_clerkId ON users(clerkId)
    `);

    logger.info('✅ Database indexes created');
  } catch (error) {
    logger.error('❌ Failed to initialize schema:', error);
    throw error;
  }
}

/**
 * Drop users table (for development/testing only)
 */
export async function dropSchema(): Promise<void> {
  try {
    await query('DROP TABLE IF EXISTS users');
    logger.info('Users table dropped');
  } catch (error) {
    logger.error('Failed to drop schema:', error);
    throw error;
  }
}

/**
 * Seed sample data
 */
export async function seedDatabase(): Promise<void> {
  try {
    const users = [
      {
        email: 'admin@commiq.com',
        firstName: 'Admin',
        lastName: 'User',
        phone: '+1234567890',
        role: 'admin',
      },
      {
        email: 'manager@commiq.com',
        firstName: 'Manager',
        lastName: 'User',
        phone: '+1234567891',
        role: 'manager',
      },
      {
        email: 'user@commiq.com',
        firstName: 'Regular',
        lastName: 'User',
        phone: '+1234567892',
        role: 'user',
      },
    ];

    for (const user of users) {
      // Check if user already exists
      const result = await query(
        'SELECT id FROM users WHERE email = $1',
        [user.email]
      );

      if (result.rows.length === 0) {
        await query(
          `INSERT INTO users (email, firstName, lastName, phone, role)
           VALUES ($1, $2, $3, $4, $5)`,
          [
            user.email,
            user.firstName,
            user.lastName,
            user.phone,
            user.role,
          ]
        );
      }
    }

    logger.info('✅ Sample data seeded');
  } catch (error) {
    logger.error('❌ Failed to seed data:', error);
    throw error;
  }
}
