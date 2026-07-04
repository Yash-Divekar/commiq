// PostgreSQL Database Connection

import pg from 'pg';
import { logger } from '../logger/logger.js';
import { env } from '../config/env.js';

const { Pool } = pg;

let pool: pg.Pool | null = null;

/**
 * Initialize database connection pool
 */
export async function initializeDatabase(): Promise<void> {
  if (pool) {
    logger.info('Database pool already initialized');
    return;
  }

  try {
    pool = new Pool({
      connectionString: env.DATABASE_URL,
    });

    // Test connection
    const client = await pool.connect();
    await client.query('SELECT NOW()');
    client.release();

    logger.info('✅ Database connection successful');
  } catch (error) {
    logger.error('❌ Database connection failed:', error);
    throw error;
  }
}

/**
 * Get database pool
 */
export function getPool(): pg.Pool {
  if (!pool) {
    throw new Error(
      'Database pool not initialized. Call initializeDatabase() first.'
    );
  }
  return pool;
}

/**
 * Close database connection
 */
export async function closeDatabase(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
    logger.info('Database connection closed');
  }
}

/**
 * Execute a query
 */
export async function query(
  text: string,
  params?: any[]
): Promise<pg.QueryResult> {
  const client = await getPool().connect();
  try {
    return await client.query(text, params);
  } finally {
    client.release();
  }
}

/**
 * Execute a transaction
 */
export async function transaction<T>(
  callback: (client: pg.PoolClient) => Promise<T>
): Promise<T> {
  const client = await getPool().connect();
  try {
    await client.query('BEGIN');
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}
