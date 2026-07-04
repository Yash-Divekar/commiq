import type { Knex } from 'knex';

/**
 * Create user_organizations mapping table (many-to-many)
 */
export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('user_organizations', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').notNullable();
    table.uuid('organization_id').notNullable();
    table.enum('role', ['member', 'admin', 'owner']).defaultTo('member').notNullable();
    table.timestamp('created_at').defaultTo(knex.fn.now()).notNullable();

    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.foreign('organization_id').references('id').inTable('organizations').onDelete('CASCADE');

    table.unique(['user_id', 'organization_id']);
    table.index(['organization_id'], 'idx_user_orgs_org_id');
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists('user_organizations');
}
