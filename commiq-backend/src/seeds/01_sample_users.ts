import type { Knex } from 'knex';

export async function seed(knex: Knex): Promise<void> {
  // Clear existing entries
  await knex('users').del();

  // Insert sample users
  await knex('users').insert([
    {
      email: 'admin@commiq.com',
      first_name: 'Admin',
      last_name: 'User',
      phone: '+1234567890',
      role: 'admin',
      status: 'active',
    },
    {
      email: 'manager@commiq.com',
      first_name: 'Manager',
      last_name: 'User',
      phone: '+0987654321',
      role: 'manager',
      status: 'active',
    },
    {
      email: 'user@commiq.com',
      first_name: 'Regular',
      last_name: 'User',
      phone: '+1122334455',
      role: 'user',
      status: 'active',
    },
  ]);
}
