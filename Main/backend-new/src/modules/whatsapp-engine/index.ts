/**
 * WhatsApp Engine Module Index
 * =============================
 * Exports for the WhatsApp workflow engine module
 */

// Routes
export { default as webhookRoutes } from './routes/webhook.routes.js';

// Services
export { whatsappEngine } from './services/engine.js';
export { triggerMatcher } from './services/trigger-matcher.js';
export { sessionManager } from './services/session-manager.js';
export { workflowExecutor } from './services/workflow-executor.js';
export { WhatsAppClient, createWhatsAppClient } from './services/whatsapp-client.js';

// Types
export * from './types/engine.types.js';
