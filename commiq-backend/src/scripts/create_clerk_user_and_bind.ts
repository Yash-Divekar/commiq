#!/usr/bin/env tsx
/*
  Script: create_clerk_user_and_bind.ts
  - Creates a Clerk user for admin@commiq.com using Clerk Admin API (requires CLERK_API_KEY)
  - Updates local DB users.clerk_id to link the created Clerk user
  Usage:
    - Set CLERK_API_KEY and optionally ADMIN_PASSWORD in your env (or .env)
    - Run: npx tsx src/scripts/create_clerk_user_and_bind.ts
*/

import { initializeDatabase, query, closeDatabase } from '../shared/db/connection.js';
import { env } from '../shared/config/env.js';

function randomPassword(length = 16) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=';
  let out = '';
  for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

async function main() {
  const CLERK_API_KEY = process.env.CLERK_API_KEY;
  const CLERK_API_BASE = process.env.CLERK_API_BASE || 'https://api.clerk.com';
  if (!CLERK_API_KEY) {
    console.error('CLERK_API_KEY is required in the environment to create a Clerk user.');
    process.exit(1);
  }

  const adminEmail = 'admin@commiq.com';
  const adminPassword = process.env.ADMIN_PASSWORD || randomPassword(16);

  await initializeDatabase();

  try {
    // Ensure local DB user exists (created by migration). If not, create it.
    let res = await query('SELECT id, clerk_id FROM users WHERE email = $1', [adminEmail]);
    let userId: string;
    if (res.rows.length === 0) {
      const insert = await query(
        `INSERT INTO users (email, first_name, last_name, phone, role, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
        [adminEmail, 'System', 'Admin', null, 'admin', 'active']
      );
      userId = insert.rows[0].id;
      console.info(`Inserted local DB user ${adminEmail} id=${userId}`);
    } else {
      userId = res.rows[0].id;
      console.info(`Found existing local DB user ${adminEmail} id=${userId}`);
      if (res.rows[0].clerk_id) {
        console.info(`User already has clerk_id=${res.rows[0].clerk_id}. Aborting to avoid duplicate.`);
        return;
      }
    }

    // Call Clerk Admin API to create the user
    const payload = {
      email_address: adminEmail,
      password: adminPassword,
    } as any;

    console.info('Creating user in Clerk...');
    const r = await fetch(`${CLERK_API_BASE}/v1/users`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${CLERK_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!r.ok) {
      const body = await r.text();
      console.error('Failed to create Clerk user:', r.status, body);
      process.exit(1);
    }

  const created = (await r.json()) as any;
  // Try to find the clerk user id in response (structure may vary by Clerk API version)
  const clerkUserId = created?.id || created?.data?.id || created?.user?.id || created?.user_id;
    if (!clerkUserId) {
      console.error('Could not determine clerk user id from response:', created);
      process.exit(1);
    }

    // Update local DB with clerk_id
    await query('UPDATE users SET clerk_id = $1 WHERE id = $2', [clerkUserId, userId]);
    console.info(`Linked local user ${adminEmail} (id=${userId}) to Clerk user id=${clerkUserId}`);

    console.info('✅ Clerk user created and bound to local DB user.');
    console.info(`Admin credentials: email=${adminEmail} password=${adminPassword}`);
    console.info('Please store the password securely and consider rotating it after first login.');
  } catch (err) {
    console.error('Error provisioning Clerk user:', err);
    process.exitCode = 1;
  } finally {
    await closeDatabase();
  }
}

if (require.main === module) {
  main();
}
