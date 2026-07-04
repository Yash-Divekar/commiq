/**
 * WhatsApp Routes
 * ========================
 * Express routes for WhatsApp webhook and admin endpoints
 */

import { Router } from 'express';
import { webhookController } from '../controllers/webhook.controller.js';
import { phoneNumberSetupController } from '../controllers/phone-number-setup.controller.js';

const router = Router();

// ===========================================================================
// Webhook Routes (public - verified by token)
// ===========================================================================

// Webhook verification (WhatsApp sends GET request to verify)
router.get(
    '/webhook',
    webhookController.verifyWebhook.bind(webhookController)
);

// Webhook handler (WhatsApp sends POST with messages)
router.post(
    '/webhook',
    webhookController.handleWebhook.bind(webhookController)
);

// Health check
router.get(
    '/webhook/health',
    webhookController.health.bind(webhookController)
);

// ===========================================================================
// Admin Routes (for phone number setup - should be protected in production)
// ===========================================================================

// Register a new phone number
router.post(
    '/phone-numbers',
    phoneNumberSetupController.registerPhoneNumber.bind(phoneNumberSetupController)
);

// List phone numbers
router.get(
    '/phone-numbers',
    phoneNumberSetupController.listPhoneNumbers.bind(phoneNumberSetupController)
);

export default router;
