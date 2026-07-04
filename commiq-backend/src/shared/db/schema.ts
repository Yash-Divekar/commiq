// Database schema initialization

import { query } from './connection.js';
import { logger } from '../logger/logger.js';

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

    // Create organizations table
    await query(`
      CREATE TABLE IF NOT EXISTS organizations (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(255) UNIQUE NOT NULL,
        slug VARCHAR(100) UNIQUE NOT NULL,
        clerk_org_id VARCHAR(255) UNIQUE,
        metadata JSONB,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        deleted_at TIMESTAMP WITH TIME ZONE
      )
    `);

    await query(`
      CREATE TABLE IF NOT EXISTS user_organizations (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL,
        organization_id UUID NOT NULL,
        role VARCHAR(50) NOT NULL DEFAULT 'member',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await query(`
      CREATE UNIQUE INDEX IF NOT EXISTS ux_user_organizations_user_org ON user_organizations(user_id, organization_id)
    `);

    // Seed Commiq organization and map admin user if present
    const existingOrg = await query(`SELECT id FROM organizations WHERE name = $1`, ['Commiq']);
    let commiqOrgId: string | null = null;
    if (existingOrg.rows.length === 0) {
      const insert = await query(
        `INSERT INTO organizations (name, slug) VALUES ($1, $2) RETURNING id`,
        ['Commiq', 'commiq']
      );
      commiqOrgId = insert.rows[0].id;
      logger.info('✅ Seeded Commiq organization');
    } else {
      commiqOrgId = existingOrg.rows[0].id;
    }

    // Map admin user (admin@commiq.com) to Commiq org if user exists
    const adminUser = await query(`SELECT id FROM users WHERE email = $1`, ['admin@commiq.com']);
    if (adminUser.rows.length > 0 && commiqOrgId) {
      const userId = adminUser.rows[0].id;
      await query(`INSERT INTO user_organizations (user_id, organization_id, role)
        VALUES ($1, $2, $3) ON CONFLICT (user_id, organization_id) DO NOTHING`,
        [userId, commiqOrgId, 'owner']
      );
      logger.info('✅ Mapped admin user to Commiq organization');
    }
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
