/**
 * Clerk Webhook Handler
 * Syncs user data from Clerk to the backend when users sign up, update, or delete
 */

import { WebhookEvent } from '@clerk/nextjs/server';
import { createUser } from '@/lib/api/userService';

const webhookSecret = process.env.CLERK_WEBHOOK_SECRET || '';

export async function POST(req: Request) {
  // Verify the webhook signature
  const svix_id = req.headers.get('svix-id') || '';
  const svix_timestamp = req.headers.get('svix-timestamp') || '';
  const svix_signature = req.headers.get('svix-signature') || '';

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Missing svix headers', { status: 400 });
  }

  const body = await req.text();
  let Webhook: any;
  try {
    // dynamically import svix to avoid bundler errors when dependency is not installed
    // @ts-ignore: optional dependency may not be installed in some environments
    ({ Webhook } = await import('svix'));
  } catch (err) {
    console.error('svix not available, cannot verify webhook signature', err);
    return new Response('svix not available', { status: 501 });
  }

  const wh = new Webhook(webhookSecret);

  let evt: WebhookEvent;

  try {
    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error('Webhook verification failed:', err);
    return new Response('Webhook verification failed', { status: 400 });
  }

  try {
    // Handle user creation event
    if (evt.type === 'user.created') {
      const { id, email_addresses, first_name, last_name, image_url } = evt.data;

      const primaryEmail = email_addresses[0]?.email_address;

      if (!primaryEmail) {
        console.warn('No email found for user:', id);
        return new Response('No email found', { status: 400 });
      }

      // Create user in backend database
      await createUser({
        email: primaryEmail,
        firstName: first_name || '',
        lastName: last_name || '',
        avatar: image_url || undefined,
        clerkId: id,
        role: 'user',
        status: 'active',
      });

      console.log('User created in backend:', id);
      return new Response('User created successfully', { status: 201 });
    }

    // Handle user update event
    if (evt.type === 'user.updated') {
      const { id, email_addresses, first_name, last_name, image_url } = evt.data;

      const primaryEmail = email_addresses[0]?.email_address;

      if (!primaryEmail) {
        console.warn('No email found for user:', id);
        return new Response('No email found', { status: 400 });
      }

      // In a real scenario, you might want to update the user instead of create
      // For now, we'll just log the update
      console.log('User updated in Clerk:', id);
      return new Response('User updated', { status: 200 });
    }

    // Handle user deletion event
    if (evt.type === 'user.deleted') {
      const { id } = evt.data;
      console.log('User deleted in Clerk:', id);
      // You might want to delete or deactivate the user in the backend
      return new Response('User deleted', { status: 200 });
    }

    return new Response('Event processed', { status: 200 });
  } catch (error) {
    console.error('Webhook error:', error);
    return new Response(
      `Webhook error: ${error instanceof Error ? error.message : 'Unknown error'}`,
      { status: 500 }
    );
  }
}
