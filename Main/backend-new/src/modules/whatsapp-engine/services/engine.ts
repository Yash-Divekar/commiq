/**
 * WhatsApp Workflow Engine
 * =========================
 * Main engine that orchestrates workflow execution for WhatsApp messages
 */

import prisma from '../../../lib/prisma.js';
import { triggerMatcher } from './trigger-matcher.js';
import { sessionManager } from './session-manager.js';
import { workflowExecutor } from './workflow-executor.js';
import type {
    WhatsAppWebhookPayload,
    IncomingMessage,
    ConversationSession,
} from '../types/engine.types.js';

export class WhatsAppWorkflowEngine {
    /**
     * Process incoming webhook from WhatsApp
     */
    async processWebhook(payload: WhatsAppWebhookPayload): Promise<void> {
        console.log('[Engine] Processing webhook payload');

        for (const entry of payload.entry) {
            for (const change of entry.changes) {
                const { metadata, messages, contacts } = change.value;

                if (!messages || messages.length === 0) {
                    continue;
                }

                const phoneNumberId = metadata.phone_number_id;
                const contactName = contacts?.[0]?.profile?.name || 'User';

                for (const message of messages) {
                    try {
                        await this.processMessage(message, phoneNumberId, contactName);
                    } catch (error) {
                        console.error('[Engine] Error processing message:', error);
                    }
                }
            }
        }
    }

    /**
     * Process a single incoming message
     */
    async processMessage(
        message: IncomingMessage,
        whatsappPhoneId: string,
        contactName: string
    ): Promise<void> {
        const userPhone = message.from;
        console.log(`[Engine] Processing message from ${userPhone} (${contactName})`);

        // Check for existing session (ongoing conversation)
        let session = await sessionManager.getSession(userPhone, whatsappPhoneId);

        if (session) {
            // Continue existing conversation
            console.log(`[Engine] Continuing session ${session.id}`);
            await this.continueWorkflow(session, message);
        } else {
            // Try to match a new workflow
            const matchResult = await triggerMatcher.findMatchingWorkflow(message, whatsappPhoneId);

            if (matchResult.matched && matchResult.workflowId) {
                console.log(`[Engine] Starting workflow ${matchResult.workflowId}`);
                await this.startWorkflow(
                    matchResult.workflowId,
                    userPhone,
                    whatsappPhoneId,
                    message
                );
            } else {
                console.log('[Engine] No matching workflow found');
                // Optionally send a default response
                await this.sendNoMatchResponse(userPhone, whatsappPhoneId);
            }
        }
    }

    /**
     * Start a new workflow session
     */
    private async startWorkflow(
        workflowId: string,
        userPhone: string,
        whatsappPhoneId: string,
        message: IncomingMessage
    ): Promise<void> {
        // Get the workflow
        const workflow = await prisma.workflowDefinition.findUnique({
            where: { id: workflowId },
            select: { id: true, organisationId: true },
        });

        if (!workflow) {
            console.error(`[Engine] Workflow ${workflowId} not found`);
            return;
        }

        // Get the start node
        const startNode = await workflowExecutor.getStartNode(workflowId);
        if (!startNode) {
            console.error(`[Engine] No start node found for workflow ${workflowId}`);
            return;
        }

        // Create session
        const session = await sessionManager.createSession(
            userPhone,
            whatsappPhoneId,
            workflowId,
            startNode.id,
            workflow.organisationId
        );

        // Get node with actions and execute
        const nodeData = await workflowExecutor.getNodeWithActions(startNode.id);
        if (nodeData) {
            await workflowExecutor.executeNode(
                nodeData.node,
                nodeData.actions,
                userPhone,
                whatsappPhoneId,
                session
            );

            // Check if this is a terminal node (no outgoing actions)
            if (nodeData.actions.length === 0 || !nodeData.actions.some(a => a.toMessageId)) {
                await sessionManager.endSession(session, 'completed');
            }
        }

        // Log execution
        await this.logExecution(session.id, startNode.id, 'NODE_EXECUTED', {
            nodeType: startNode.type,
            triggeredBy: message.type,
        });
    }

    /**
     * Continue an existing workflow
     */
    private async continueWorkflow(
        session: ConversationSession,
        message: IncomingMessage
    ): Promise<void> {
        // Extract user response
        const userResponse = this.extractUserResponse(message);
        if (!userResponse) {
            console.log('[Engine] Could not extract user response');
            return;
        }

        // Find the next node based on user's response
        const { nextNodeId, action } = await workflowExecutor.findNextNode(
            session.currentNodeId,
            userResponse,
            session.workflowId
        );

        if (nextNodeId) {
            // Get the next node and execute
            const nodeData = await workflowExecutor.getNodeWithActions(nextNodeId);
            if (nodeData) {
                // Apply delay if specified in action
                if (action?.delaySeconds) {
                    session.variables._delay = action.delaySeconds;
                }

                // Store user response in session
                session.variables._lastResponse = userResponse;
                session.variables[`_response_${session.currentNodeId}`] = userResponse;

                // Update session
                await sessionManager.updateSession(session, {
                    currentNodeId: nextNodeId,
                    variables: session.variables,
                });

                // Execute the node
                await workflowExecutor.executeNode(
                    nodeData.node,
                    nodeData.actions,
                    session.phoneNumber,
                    session.whatsappPhoneId,
                    session
                );

                // Check if workflow is complete
                if (nodeData.actions.length === 0 || !nodeData.actions.some(a => a.toMessageId)) {
                    await sessionManager.endSession(session, 'completed');
                    console.log(`[Engine] Workflow completed for session ${session.id}`);
                }

                // Log execution
                await this.logExecution(session.id, nextNodeId, 'NODE_EXECUTED', {
                    previousNodeId: session.currentNodeId,
                    userResponse,
                    actionId: action?.id,
                });
            }
        } else {
            // No valid next node - could be invalid response
            console.log('[Engine] No valid next node found for response:', userResponse);

            // Re-send current node message
            const currentNodeData = await workflowExecutor.getNodeWithActions(session.currentNodeId);
            if (currentNodeData) {
                // Send a "please select valid option" message
                await workflowExecutor.executeNode(
                    currentNodeData.node,
                    currentNodeData.actions,
                    session.phoneNumber,
                    session.whatsappPhoneId,
                    session
                );
            }
        }
    }

    /**
     * Extract user response text from message
     */
    private extractUserResponse(message: IncomingMessage): string | null {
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
     * Send response when no workflow matches
     */
    private async sendNoMatchResponse(
        userPhone: string,
        whatsappPhoneId: string
    ): Promise<void> {
        // This can be customized based on business needs
        // For now, we silently ignore unmatched messages
        // You could send a default response here
        console.log(`[Engine] No matching workflow for ${userPhone}`);
    }

    /**
     * Log workflow execution event
     */
    private async logExecution(
        executionId: string,
        nodeId: string,
        eventType: string,
        details: Record<string, any>
    ): Promise<void> {
        try {
            // Update execution with event log
            const execution = await prisma.workflowExecution.findUnique({
                where: { id: executionId },
                select: { executionState: true },
            });

            const state = (execution?.executionState as any) || {};
            const events = state.events || [];
            events.push({
                timestamp: new Date().toISOString(),
                nodeId,
                eventType,
                details,
            });

            await prisma.workflowExecution.update({
                where: { id: executionId },
                data: {
                    executionState: { ...state, events },
                },
            });
        } catch (error) {
            console.error('[Engine] Failed to log execution:', error);
        }
    }
}

export const whatsappEngine = new WhatsAppWorkflowEngine();
