import express, { Request, Response, NextFunction, Router } from 'express';
import { logger } from '../utils/logger.js';
import { fileLogger } from '../shared/logger/fileLogger.js';

const VERIFY_TOKEN = process.env.VERIFY_TOKEN || 'your_verify_token';

/**
 * MetaService
 * Provides helpers and an Express router for handling public webhook endpoints
 * (verification & incoming events). The router can be mounted by the app's
 * route files where needed.
 */
export class MetaService {
  /**
   * Verify webhook GET request (used by platforms like Facebook/Meta)
   */
  static verify(req: Request, res: Response, next: NextFunction) {
    try {
      const mode = String(req.query['hub.mode'] || '');
      const token = String(req.query['hub.verify_token'] || '');
      const challenge = req.query['hub.challenge'];

      logger.info('Webhook verification request', { mode });

      if (mode === 'subscribe' && token === VERIFY_TOKEN) {
        // Return the challenge as plain text
        return res.status(200).send(String(challenge || ''));
      }

      return res.status(403).send('Verification token mismatch');
    } catch (error) {
      logger.error('Error verifying webhook:', error);
      return next(error);
    }
  }

  /**
   * Handle incoming webhook POST events
   * Processes the payload and returns 200 quickly (acknowledgement).
   */
  static async handleEvent(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = req.body;
      logger.info('Incoming webhook event', { payloadType: typeof payload });

      // Basic validation
      if (!payload) {
        logger.warn('Empty webhook payload received');
        return res.status(400).json({ message: 'Empty payload' });
      }

      // TODO: Add platform-specific signature verification here if required
      // TODO: Dispatch to internal handlers / services based on payload contents

      // For now, log payload and acknowledge receipt
      logger.debug('Webhook payload:', payload);
      fileLogger.log(`WEBHOOK RECEIVED | Payload: ${JSON.stringify(payload)}`);

      return res.status(200).json({ message: 'Event received' });
    } catch (error) {
      logger.error('Error handling webhook event:', error);
      return next(error);
    }
  }

  /**
   * Returns an express.Router configured for `/webhook` endpoints.
   * Mount it in your app like: `app.use(MetaService.router())`
   */
  static router(): Router {
    const router = express.Router();
    // Ensure body parsing is available on this router
    router.use(express.json());

    router.get('/webhook', this.verify);
    router.post('/webhook', this.handleEvent);

    return router;
  }
}

export default MetaService;
