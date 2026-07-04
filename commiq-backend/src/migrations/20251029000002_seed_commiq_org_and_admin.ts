import type { Knex } from 'knex';

/**
 * Seed default organization `Commiq` and a system admin user `admin@commiq.com`.
 * This migration is idempotent and will not duplicate records if they exist.
 */
export async function up(knex: Knex): Promise<void> {
  // Wrap in a transaction for safety
  await knex.transaction(async (trx) => {
    // Ensure organization exists
    const org = await trx('organizations').where({ name: 'Commiq' }).first();
    let orgId: string;
    if (!org) {
      const [inserted] = await trx('organizations')
        .insert({ name: 'Commiq', slug: 'commiq' })
        .returning('id');
      orgId = typeof inserted === 'object' ? (inserted as any).id : (inserted as string);
    } else {
      orgId = org.id;
    }

    // Ensure admin user exists (local DB record). Authentication (Clerk) should be provisioned separately.
    const adminEmail = 'admin@commiq.com';
    const existingUser = await trx('users').where({ email: adminEmail }).first();
    let userId: string;
    if (!existingUser) {
      const [insertedUser] = await trx('users')
        .insert({
          email: adminEmail,
          first_name: 'System',
          last_name: 'Admin',
          phone: null,
          avatar: null,
          role: 'admin',
          status: 'active',
        })
        .returning('id');

      userId = typeof insertedUser === 'object' ? (insertedUser as any).id : (insertedUser as string);
    } else {
      userId = existingUser.id;
      // ensure user role is admin
      if (existingUser.role !== 'admin') {
        await trx('users').where({ id: userId }).update({ role: 'admin' });
      }
    }

    // Map user to organization with highest role available (owner)
    const mapping = await trx('user_organizations')
      .where({ user_id: userId, organization_id: orgId })
      .first();
    if (!mapping) {
      await trx('user_organizations').insert({
        user_id: userId,
        organization_id: orgId,
        role: 'owner',
      });
    }

    // Print a note to console for the developer/operator running migrations
    // (migrations run in Node, so console output is visible in most environments)
    // Note: Clerk-managed authentication must be created via Clerk dashboard or API separately.
    // The DB user record exists so app-level references and ownership checks work immediately.
    // To enable login via Clerk, create a Clerk user with email admin@commiq.com and set its clerk_id
    // into the users.clerk_id column for the created user row.
    // Example SQL to set clerk_id afterwards:
    //   UPDATE users SET clerk_id = '<CLERK_USER_ID>' WHERE email = 'admin@commiq.com';
    // We don't attempt to call external services from a migration.
    // Logging for operator visibility:
    // eslint-disable-next-line no-console
    console.info(`Seeded Commiq org (id=${orgId}) and admin user (${adminEmail}, id=${userId}).`);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.transaction(async (trx) => {
    const adminEmail = 'admin@commiq.com';
    // Remove mapping(s) for admin user and Commiq org
    const org = await trx('organizations').where({ slug: 'commiq' }).first();
    if (org) {
      const orgId = org.id;
      // delete mappings for this org and admin user if present
      const user = await trx('users').where({ email: adminEmail }).first();
      if (user) {
        await trx('user_organizations').where({ user_id: user.id, organization_id: orgId }).del();
      }
    }

    // Optionally remove the seeded users (only if they match the seeded emails)
    await trx('users').whereIn('email', ['admin@commiq.com', 'manager@commiq.com', 'user@commiq.com']).del();

    // Optionally remove the organization if it has no other references
    if (org) {
      const remaining = await trx('user_organizations').where({ organization_id: org.id }).first();
      if (!remaining) {
        await trx('organizations').where({ id: org.id }).del();
      }
    }
  });
}
