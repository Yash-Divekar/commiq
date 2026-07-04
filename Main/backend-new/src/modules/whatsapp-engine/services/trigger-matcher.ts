/**
 * Trigger Matcher Service
 * ========================
 * Matches incoming messages to workflow triggers
 */

import prisma from '../../../lib/prisma.js';
import type { TriggerMatchResult, IncomingMessage } from '../types/engine.types.js';

export class TriggerMatcher {
    /**
     * Find matching workflow for an incoming message
     */
    async findMatchingWorkflow(
        message: IncomingMessage,
        whatsappPhoneId: string
    ): Promise<TriggerMatchResult> {
        // Get message text to match against
        const messageText = this.extractMessageText(message);

        if (!messageText) {
            console.log('[TriggerMatcher] No text to match');
            return { matched: false };
        }

        console.log(`[TriggerMatcher] Matching text: "${messageText}"`);

        // Find the phone number to get organisation
        const phoneNumber = await prisma.whatsAppPhoneNumber.findFirst({
            where: { phoneNumberId: whatsappPhoneId },
            select: { organisationId: true },
        });

        if (!phoneNumber) {
            console.log(`[TriggerMatcher] Phone number ${whatsappPhoneId} not found`);
            return { matched: false };
        }

        // Get all active triggers for this organisation, ordered by priority
        const triggers = await prisma.workflowTrigger.findMany({
            where: {
                isActive: true,
                workflow: {
                    organisationId: phoneNumber.organisationId,
                    status: 'PUBLISHED',
                    OR: [
                        { phoneNumberId: whatsappPhoneId },
                        { phoneNumberId: null }, // Global workflows
                    ],
                },
            },
            include: {
                workflow: {
                    select: { id: true, name: true, phoneNumberId: true },
                },
            },
            orderBy: [
                { priority: 'desc' },
                { createdAt: 'asc' },
            ],
        });

        console.log(`[TriggerMatcher] Found ${triggers.length} active triggers`);

        // Try each trigger in priority order
        for (const trigger of triggers) {
            const isMatch = this.matchTrigger(messageText, trigger.type, trigger.pattern);

            if (isMatch) {
                console.log(`[TriggerMatcher] Matched trigger ${trigger.id} -> workflow ${trigger.workflow.name}`);
                return {
                    matched: true,
                    workflowId: trigger.workflowId,
                    triggerId: trigger.id,
                    triggerType: trigger.type,
                };
            }
        }

        console.log('[TriggerMatcher] No matching trigger found');
        return { matched: false };
    }

    /**
     * Extract text from various message types
     */
    private extractMessageText(message: IncomingMessage): string | null {
        switch (message.type) {
            case 'text':
                return message.text?.body || null;

            case 'interactive':
                if (message.interactive?.button_reply) {
                    return message.interactive.button_reply.id;
                }
                if (message.interactive?.list_reply) {
                    return message.interactive.list_reply.id;
                }
                return null;

            case 'button':
                return message.button?.payload || message.button?.text || null;

            default:
                return null;
        }
    }

    /**
     * Check if message matches a trigger pattern
     */
    private matchTrigger(text: string, type: string, pattern: string): boolean {
        const normalizedText = text.toLowerCase().trim();
        const normalizedPattern = pattern.toLowerCase().trim();

        switch (type) {
            case 'LITERAL':
                return normalizedText === normalizedPattern;

            case 'STARTS_WITH':
                return normalizedText.startsWith(normalizedPattern);

            case 'ENDS_WITH':
                return normalizedText.endsWith(normalizedPattern);

            case 'CONTAINS':
                return normalizedText.includes(normalizedPattern);

            case 'REGEX':
                try {
                    const regex = new RegExp(pattern, 'i');
                    return regex.test(text);
                } catch {
                    console.error(`[TriggerMatcher] Invalid regex pattern: ${pattern}`);
                    return false;
                }

            default:
                return false;
        }
    }
}

export const triggerMatcher = new TriggerMatcher();
