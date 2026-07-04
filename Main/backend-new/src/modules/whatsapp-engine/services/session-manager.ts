/**
 * Session Manager Service
 * ========================
 * Manages conversation sessions for multi-step workflows
 */

import prisma from '../../../lib/prisma.js';
import type { ConversationSession } from '../types/engine.types.js';

// Session expiry time (30 minutes)
const SESSION_EXPIRY_MS = 30 * 60 * 1000;

// In-memory session cache (for fast access)
const sessionCache = new Map<string, ConversationSession>();

export class SessionManager {
    /**
     * Create a session key from phone number
     */
    private getSessionKey(phoneNumber: string, whatsappPhoneId: string): string {
        return `${whatsappPhoneId}:${phoneNumber}`;
    }

    /**
     * Get WhatsAppPhoneNumber record ID from Meta's phone number ID
     */
    private async getPhoneNumberRecordId(metaPhoneNumberId: string): Promise<string | null> {
        const record = await prisma.whatsAppPhoneNumber.findFirst({
            where: { phoneNumberId: metaPhoneNumberId },
            select: { id: true },
        });
        return record?.id || null;
    }

    /**
     * Get or create a session for a user
     */
    async getSession(
        phoneNumber: string,
        whatsappPhoneId: string
    ): Promise<ConversationSession | null> {
        const key = this.getSessionKey(phoneNumber, whatsappPhoneId);


        // Get the phone number record ID
        const phoneNumberRecordId = await this.getPhoneNumberRecordId(whatsappPhoneId);
        if (!phoneNumberRecordId) {
            console.log(`[SessionManager] Phone number record not found for: ${whatsappPhoneId}`);
            return null;
        }

        // Check database
        const dbSession = await prisma.workflowExecution.findFirst({
            where: {
                userPhoneNumber: phoneNumber,
                status: 'active',
                phoneNumberId: phoneNumberRecordId,
            },
            include: {
                workflow: {
                    select: { organisationId: true },
                },
            },
            orderBy: { startedAt: 'desc' },
        });

        if (dbSession) {
            const session: ConversationSession = {
                id: dbSession.id,
                phoneNumber,
                whatsappPhoneId,
                organisationId: dbSession.workflow.organisationId,
                workflowId: dbSession.workflowId,
                currentNodeId: (dbSession.executionState as any)?.currentNodeId || '',
                previousNodeIds: (dbSession.executionState as any)?.history || [],
                variables: (dbSession.executionState as any)?.variables || {},
                createdAt: dbSession.startedAt,
                updatedAt: dbSession.lastActivityAt,
                expiresAt: new Date(Date.now() + SESSION_EXPIRY_MS),
            };

            sessionCache.set(key, session);
            return session;
        }

        return null;
    }

    /**
     * Create a new session
     */
    async createSession(
        phoneNumber: string,
        whatsappPhoneId: string,
        workflowId: string,
        startNodeId: string,
        organisationId: string
    ): Promise<ConversationSession> {
        const key = this.getSessionKey(phoneNumber, whatsappPhoneId);

        // Get the phone number record ID
        const phoneNumberRecordId = await this.getPhoneNumberRecordId(whatsappPhoneId);
        if (!phoneNumberRecordId) {
            throw new Error(`WhatsApp phone number not registered: ${whatsappPhoneId}`);
        }

        // Create in database
        const execution = await prisma.workflowExecution.create({
            data: {
                workflowId,
                organisationId,
                phoneNumberId: phoneNumberRecordId, // Use the database record ID, not Meta's ID
                userPhoneNumber: phoneNumber,
                status: 'active',
                executionState: {
                    currentNodeId: startNodeId,
                    history: [],
                    variables: {},
                },
            },
        });

        const session: ConversationSession = {
            id: execution.id,
            phoneNumber,
            whatsappPhoneId,
            organisationId,
            workflowId,
            currentNodeId: startNodeId,
            previousNodeIds: [],
            variables: {},
            createdAt: execution.startedAt,
            updatedAt: execution.lastActivityAt,
            expiresAt: new Date(Date.now() + SESSION_EXPIRY_MS),
        };

        sessionCache.set(key, session);
        return session;
    }

    /**
     * Update session state
     */
    async updateSession(
        session: ConversationSession,
        updates: {
            currentNodeId?: string;
            variables?: Record<string, any>;
        }
    ): Promise<ConversationSession> {
        const key = this.getSessionKey(session.phoneNumber, session.whatsappPhoneId);

        // Update history if node changed
        if (updates.currentNodeId && updates.currentNodeId !== session.currentNodeId) {
            session.previousNodeIds.push(session.currentNodeId);
        }

        // Apply updates
        if (updates.currentNodeId) {
            session.currentNodeId = updates.currentNodeId;
        }
        if (updates.variables) {
            session.variables = { ...session.variables, ...updates.variables };
        }
        session.updatedAt = new Date();
        session.expiresAt = new Date(Date.now() + SESSION_EXPIRY_MS);

        // Update database
        await prisma.workflowExecution.update({
            where: { id: session.id },
            data: {
                lastActivityAt: new Date(),
                executionState: {
                    currentNodeId: session.currentNodeId,
                    history: session.previousNodeIds,
                    variables: session.variables,
                },
            },
        });

        // Update cache
        sessionCache.set(key, session);
        return session;
    }

    /**
     * Complete/end a session
     */
    async endSession(session: ConversationSession, status: 'completed' | 'error' = 'completed'): Promise<void> {
        const key = this.getSessionKey(session.phoneNumber, session.whatsappPhoneId);

        // Update database
        await prisma.workflowExecution.update({
            where: { id: session.id },
            data: {
                status,
                completedAt: new Date(),
                lastActivityAt: new Date(),
            },
        });

        // Remove from cache
        sessionCache.delete(key);
    }

    /**
     * Clear expired sessions from cache
     */
    clearExpiredSessions(): void {
        const now = new Date();
        for (const [key, session] of sessionCache) {
            if (now >= session.expiresAt) {
                sessionCache.delete(key);
            }
        }
    }
}

export const sessionManager = new SessionManager();

// Periodically clear expired sessions
setInterval(() => sessionManager.clearExpiredSessions(), 5 * 60 * 1000);
