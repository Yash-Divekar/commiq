/**
 * WhatsApp Webhook Controller
 * ============================
 * Handles incoming webhooks from WhatsApp Cloud API
 */

import type { Request, Response, NextFunction } from 'express';
import { whatsappEngine } from '../services/engine.js';
import type { WhatsAppWebhookPayload } from '../types/engine.types.js';

export class WebhookController {
    /**
     * Webhook verification (GET)
     * WhatsApp sends a verification request when setting up webhooks
     */
    verifyWebhook(req: Request, res: Response): void {
        const mode = req.query['hub.mode'];
        const token = req.query['hub.verify_token'];
        const challenge = req.query['hub.challenge'];

        const verifyToken = process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN;
        console.log("validating", mode, token, verifyToken)
        if (mode === 'subscribe' && token === verifyToken) {
            console.log('[Webhook] Verification successful');
            res.status(200).send(challenge);
        } else {
            console.warn('[Webhook] Verification failed');
            res.status(403).send('Forbidden');
        }
    }

    /**
     * Webhook handler (POST)
     * Receives incoming messages and status updates
     */
    async handleWebhook(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const payload = req.body as WhatsAppWebhookPayload;

            // Validate payload structure
            if (payload.object !== 'whatsapp_business_account') {
                console.warn('[Webhook] Invalid payload object:', payload.object);
                res.status(400).json({ error: 'Invalid payload' });
                return;
            }

            // Respond immediately to acknowledge receipt
            res.status(200).json({ status: 'received' });

            // Process asynchronously to avoid timeout
            setImmediate(async () => {
                try {
                    await whatsappEngine.processWebhook(payload);
                } catch (error) {
                    console.error('[Webhook] Error processing webhook:', error);
                }
            });
        } catch (error) {
            console.error('[Webhook] Error in webhook handler:', error);
            next(error);
        }
    }

    /**
     * Health check for the webhook endpoint
     */
    health(_req: Request, res: Response): void {
        res.json({
            status: 'ok',
            service: 'whatsapp-webhook',
            timestamp: new Date().toISOString(),
        });
    }
}

export const webhookController = new WebhookController();
