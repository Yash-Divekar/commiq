import type { Knex } from 'knex';

/**
 * Create organizations table
 */
export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('organizations', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('name', 255).notNullable().unique();
    table.string('slug', 100).notNullable().unique();
    table.string('clerk_org_id').nullable().unique();
    table.text('metadata').nullable();
    table.timestamp('created_at').defaultTo(knex.fn.now()).notNullable();
    table.timestamp('updated_at').defaultTo(knex.fn.now()).notNullable();
    table.timestamp('deleted_at').nullable();
    table.index('slug', 'idx_organizations_slug');
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists('organizations');
}
