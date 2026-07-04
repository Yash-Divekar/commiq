/**
 * WhatsApp API Client
 * ====================
 * Handles communication with WhatsApp Cloud API
 */

import type { OutgoingMessage, InteractiveMessage } from '../types/engine.types.js';

const WHATSAPP_API_VERSION = 'v24.0';
const WHATSAPP_API_BASE = `https://graph.facebook.com/${WHATSAPP_API_VERSION}`;

export class WhatsAppClient {
    private accessToken: string;
    private phoneNumberId: string;

    constructor(accessToken: string, phoneNumberId: string) {
        this.accessToken = accessToken;
        this.phoneNumberId = phoneNumberId;
    }

    /**
     * Send a text message
     */
    async sendTextMessage(to: string, text: string, previewUrl = false): Promise<string> {
        const message: OutgoingMessage = {
            messaging_product: 'whatsapp',
            recipient_type: 'individual',
            to,
            type: 'text',
            text: { body: text, preview_url: previewUrl },
        };

        return this.sendMessage(message);
    }

    /**
     * Send an interactive message (buttons or list)
     */
    async sendInteractiveMessage(to: string, interactive: InteractiveMessage): Promise<string> {
        const message: OutgoingMessage = {
            messaging_product: 'whatsapp',
            recipient_type: 'individual',
            to,
            type: 'interactive',
            interactive,
        };

        return this.sendMessage(message);
    }

    /**
     * Send a button message (up to 3 buttons)
     */
    async sendButtonMessage(
        to: string,
        bodyText: string,
        buttons: Array<{ id: string; title: string }>,
        options?: { headerText?: string; footerText?: string }
    ): Promise<string> {
        const interactive: InteractiveMessage = {
            type: 'button',
            body: { text: bodyText },
            action: {
                buttons: buttons.slice(0, 3).map((btn) => ({
                    type: 'reply' as const,
                    reply: { id: btn.id, title: btn.title.slice(0, 20) },
                })),
            },
        };

        if (options?.headerText) {
            interactive.header = { type: 'text', text: options.headerText };
        }
        if (options?.footerText) {
            interactive.footer = { text: options.footerText };
        }

        return this.sendInteractiveMessage(to, interactive);
    }

    /**
     * Send a list message (up to 10 items)
     */
    async sendListMessage(
        to: string,
        bodyText: string,
        buttonText: string,
        sections: Array<{
            title?: string;
            rows: Array<{ id: string; title: string; description?: string }>;
        }>,
        options?: { headerText?: string; footerText?: string }
    ): Promise<string> {
        const interactive: InteractiveMessage = {
            type: 'list',
            body: { text: bodyText },
            action: {
                button: buttonText.slice(0, 20),
                sections: sections.map((section) => ({
                    title: section.title?.slice(0, 24),
                    rows: section.rows.slice(0, 10).map((row) => ({
                        id: row.id.slice(0, 200),
                        title: row.title.slice(0, 24),
                        description: row.description?.slice(0, 72),
                    })),
                })),
            },
        };

        if (options?.headerText) {
            interactive.header = { type: 'text', text: options.headerText };
        }
        if (options?.footerText) {
            interactive.footer = { text: options.footerText };
        }

        return this.sendInteractiveMessage(to, interactive);
    }

    /**
     * Send an image message
     */
    async sendImageMessage(to: string, imageUrl: string, caption?: string): Promise<string> {
        const message: OutgoingMessage = {
            messaging_product: 'whatsapp',
            recipient_type: 'individual',
            to,
            type: 'image',
            image: { link: imageUrl, caption },
        };

        return this.sendMessage(message);
    }

    /**
     * Send a document message
     */
    async sendDocumentMessage(
        to: string,
        documentUrl: string,
        filename: string,
        caption?: string
    ): Promise<string> {
        const message: OutgoingMessage = {
            messaging_product: 'whatsapp',
            recipient_type: 'individual',
            to,
            type: 'document',
            document: { link: documentUrl, filename, caption },
        };

        return this.sendMessage(message);
    }

    /**
     * Mark message as read
     */
    async markAsRead(messageId: string): Promise<void> {
        await this.makeRequest('messages', {
            messaging_product: 'whatsapp',
            status: 'read',
            message_id: messageId,
        });
    }

    /**
     * Core message sending method
     */
    private async sendMessage(message: OutgoingMessage): Promise<string> {
        const response = await this.makeRequest('messages', message);
        return response.messages?.[0]?.id || '';
    }

    /**
     * Make API request to WhatsApp Cloud API
     */
    private async makeRequest(endpoint: string, body: any): Promise<any> {
        const url = `${WHATSAPP_API_BASE}/${this.phoneNumberId}/${endpoint}`;

        console.log(`[WhatsApp API] POST ${url}`);
        console.log("\n\n ", body)
        console.log("\n\n ", {...body})
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${this.accessToken}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });

        if (!response.ok) {
            const error = await response.json();
            console.error('[WhatsApp API] Error:', error);
            throw new Error(
                error.error?.message || `WhatsApp API error: ${response.status}`
            );
        }

        return response.json();
    }
}

/**
 * Create WhatsApp client from database credentials
 * @param phoneNumberId - Meta's phone number ID (e.g., "847041221833263")
 */
export async function createWhatsAppClient(phoneNumberId: string): Promise<WhatsAppClient> {
    // Import prisma here to avoid circular dependency issues
    const { default: prisma } = await import('../../../lib/prisma.js');

    // Look up the phone number record in the database
    const phoneRecord = await prisma.whatsAppPhoneNumber.findFirst({
        where: { phoneNumberId },
        select: { accessToken: true, id: true },
    });

    if (!phoneRecord) {
        throw new Error(`WhatsApp phone number not found in database: ${phoneNumberId}`);
    }

    if (!phoneRecord.accessToken) {
        throw new Error(`No access token configured for phone number: ${phoneNumberId}`);
    }

    return new WhatsAppClient(phoneRecord.accessToken, phoneNumberId);
}
