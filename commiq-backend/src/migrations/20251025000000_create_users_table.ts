import type { Knex } from 'knex';

/**
 * Create users table
 * Timestamp: 2025-10-25
 */
export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('users', (table) => {
    // Primary Key
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));

    // Personal Information
    table.string('email', 255).unique().notNullable();
    table.string('first_name', 100).notNullable();
    table.string('last_name', 100).notNullable();
    table.string('phone', 20).nullable();
    table.string('avatar').nullable();

    // Role & Status
    table.enum('role', ['admin', 'manager', 'user']).defaultTo('user').notNullable();
    table.enum('status', ['active', 'inactive', 'suspended']).defaultTo('active').notNullable();

    // Authentication
    table.string('clerk_id').unique().nullable();

    // Timestamps
    table.timestamp('created_at').defaultTo(knex.fn.now()).notNullable();
    table.timestamp('updated_at').defaultTo(knex.fn.now()).notNullable();
    table.timestamp('last_login').nullable();

    // Indexes for performance
    table.index('email', 'idx_users_email');
    table.index('clerk_id', 'idx_users_clerk_id');
    table.index('role', 'idx_users_role');
    table.index('status', 'idx_users_status');
    table.index('created_at', 'idx_users_created_at');
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTable('users');
}
