/**
 * Workflow Executor Service
 * ==========================
 * Executes workflow nodes and sends WhatsApp messages
 */

import prisma from '../../../lib/prisma.js';
import { createWhatsAppClient, WhatsAppClient } from './whatsapp-client.js';
import { sessionManager } from './session-manager.js';
import type {
    ConversationSession,
    IncomingMessage,
    NodeExecutionResult,
} from '../types/engine.types.js';

interface MessageNode {
    id: string;
    type: string;
    subtype: string | null;
    headerType: string | null;
    headerData: string | null;
    bodyData: string | null;
    footerData: string | null;
    extraMeta: any;
}

interface Action {
    id: string;
    actionType: string;
    title: string;
    description: string | null;
    toMessageId: string | null;
    delaySeconds: number;
    orderIndex: number | null;
    extraData: any;
}

export class WorkflowExecutor {
    /**
     * Execute a node and send the corresponding message
     */
    async executeNode(
        node: MessageNode,
        actions: Action[],
        to: string,
        whatsappPhoneId: string,
        session?: ConversationSession
    ): Promise<NodeExecutionResult> {
        try {
            const client = await createWhatsAppClient(whatsappPhoneId);

            // Add delay if specified in session variables
            if (session?.variables._delay) {
                await this.sleep(session.variables._delay * 1000);
            }

            // Execute based on message type
            switch (node.type) {
                case 'TEXT':
                    await this.sendTextNode(client, to, node);
                    break;

                case 'INTERACTIVE':
                    await this.sendInteractiveNode(client, to, node, actions);
                    break;

                case 'IMAGE':
                    await this.sendImageNode(client, to, node);
                    break;

                case 'VIDEO':
                    await this.sendVideoNode(client, to, node);
                    break;

                case 'DOCUMENT':
                    await this.sendDocumentNode(client, to, node);
                    break;

                case 'LOCATION':
                    await this.sendLocationNode(client, to, node);
                    break;

                default:
                    console.warn(`[Executor] Unsupported node type: ${node.type}`);
                    // Fall back to text if body exists
                    if (node.bodyData) {
                        await client.sendTextMessage(to, node.bodyData);
                    }
            }

            console.log(`[Executor] Sent ${node.type} message to ${to}`);

            return {
                success: true,
                messageSent: true,
            };
        } catch (error: any) {
            console.error('[Executor] Error executing node:', error);
            return {
                success: false,
                messageSent: false,
                error: error.message,
            };
        }
    }

    /**
     * Send a text message node
     */
    private async sendTextNode(client: WhatsAppClient, to: string, node: MessageNode): Promise<void> {
        const text = node.bodyData || '';
        await client.sendTextMessage(to, text);
    }

    /**
     * Send an interactive node (buttons or list)
     */
    private async sendInteractiveNode(
        client: WhatsAppClient,
        to: string,
        node: MessageNode,
        actions: Action[]
    ): Promise<void> {
        const bodyText = node.bodyData || 'Please select an option:';
        const footerText = node.footerData || undefined;
        const headerText = node.headerType === 'TEXT' ? node.headerData || undefined : undefined;

        // Sort actions by order
        const sortedActions = [...actions].sort((a, b) =>
            (a.orderIndex ?? 999) - (b.orderIndex ?? 999)
        );

        if (node.subtype === 'REPLY_BUTTON' || node.subtype === 'REPLY') {
            // Button message (max 3 buttons)
            const buttons = sortedActions
                .filter((a) => a.actionType === 'REPLY')
                .slice(0, 3)
                .map((action) => ({
                    id: action.id,
                    title: action.title.slice(0, 20),
                }));

            if (buttons.length > 0) {
                const options: { headerText?: string; footerText?: string } = {};
                if (headerText) options.headerText = headerText;
                if (footerText) options.footerText = footerText;
                await client.sendButtonMessage(to, bodyText, buttons, options);
            } else {
                // No buttons, send as text
                await client.sendTextMessage(to, bodyText);
            }
        } else if (node.subtype === 'LIST') {
            // List message
            const listActions = sortedActions.filter(
                (a) => a.actionType === 'LIST_ITEM' || a.actionType === 'LIST'
            );

            const sections = [
                {
                    title: 'Options',
                    rows: listActions.slice(0, 10).map((action) => {
                        const row: { id: string; title: string; description?: string } = {
                            id: action.id,
                            title: action.title.slice(0, 24),
                        };
                        if (action.description) {
                            row.description = action.description.slice(0, 72);
                        }
                        return row;
                    }),
                },
            ];

            const buttonText = (node.extraMeta as any)?.list_button_text || 'View Options';

            if (sections[0] && sections[0].rows.length > 0) {
                const options: { headerText?: string; footerText?: string } = {};
                if (headerText) options.headerText = headerText;
                if (footerText) options.footerText = footerText;
                await client.sendListMessage(to, bodyText, buttonText, sections, options);
            } else {
                await client.sendTextMessage(to, bodyText);
            }
        } else if (node.subtype === 'CTA_URL' || node.subtype === 'CTA') {
            // CTA URL - send as text with URL
            const ctaAction = sortedActions.find((a) => a.actionType === 'CTA_URL');
            const url = ctaAction?.extraData?.url || '';
            const text = url ? `${bodyText}\n\n🔗 ${url}` : bodyText;
            await client.sendTextMessage(to, text, true);
        } else {
            // Default to text
            await client.sendTextMessage(to, bodyText);
        }
    }

    /**
     * Send an image node
     */
    private async sendImageNode(client: WhatsAppClient, to: string, node: MessageNode): Promise<void> {
        const imageUrl = node.headerData || '';
        const caption = node.bodyData || undefined;

        if (imageUrl) {
            await client.sendImageMessage(to, imageUrl, caption);
        } else if (caption) {
            await client.sendTextMessage(to, caption);
        }
    }

    /**
     * Send a video node
     */
    private async sendVideoNode(client: WhatsAppClient, to: string, node: MessageNode): Promise<void> {
        const videoUrl = node.headerData || '';
        const caption = node.bodyData || undefined;

        if (videoUrl) {
            await client.sendTextMessage(to, `🎥 Video: ${videoUrl}${caption ? '\n\n' + caption : ''}`);
        }
    }

    /**
     * Send a document node
     */
    private async sendDocumentNode(client: WhatsAppClient, to: string, node: MessageNode): Promise<void> {
        const docUrl = node.headerData || '';
        const filename = (node.extraMeta as any)?.filename || 'document';
        const caption = node.bodyData || undefined;

        if (docUrl) {
            await client.sendDocumentMessage(to, docUrl, filename, caption);
        }
    }

    /**
     * Send a location node
     */
    private async sendLocationNode(client: WhatsAppClient, to: string, node: MessageNode): Promise<void> {
        const meta = node.extraMeta as any;
        if (meta?.latitude && meta?.longitude) {
            // WhatsApp API requires location message type
            await client.sendTextMessage(
                to,
                `📍 Location: ${meta.name || 'Location'}\n` +
                `Coordinates: ${meta.latitude}, ${meta.longitude}\n` +
                (meta.address ? `Address: ${meta.address}` : '')
            );
        }
    }

    /**
     * Find the next node based on user's action selection
     */
    async findNextNode(
        currentNodeId: string,
        userResponse: string,
        workflowId: string
    ): Promise<{ nextNodeId: string | null; action: Action | null }> {
        // Get all actions from the current node
        const actions = await prisma.action.findMany({
            where: {
                workflowId,
                fromMessageId: currentNodeId,
            },
            orderBy: { orderIndex: 'asc' },
        });

        // Find matching action based on user response
        const matchedAction = actions.find((action) => {
            // Match by action ID (for interactive responses)
            if (action.id === userResponse) return true;
            // Match by title (for text responses)
            if (action.title.toLowerCase() === userResponse.toLowerCase()) return true;
            return false;
        });

        if (matchedAction && matchedAction.toMessageId) {
            return {
                nextNodeId: matchedAction.toMessageId,
                action: matchedAction as Action,
            };
        }

        // If no match and only one action with a target, use it (implicit navigation)
        const navigableActions = actions.filter((a) => a.toMessageId);
        if (navigableActions.length === 1 && navigableActions[0]) {
            return {
                nextNodeId: navigableActions[0].toMessageId,
                action: navigableActions[0] as Action,
            };
        }

        return { nextNodeId: null, action: null };
    }

    /**
     * Get the start node for a workflow
     */
    async getStartNode(workflowId: string): Promise<MessageNode | null> {
        // Get the first node (nodes without incoming actions)
        const nodes = await prisma.messageNode.findMany({
            where: { workflowId },
            include: {
                incomingActions: { select: { id: true } },
            },
        });

        // Find node with no incoming actions (start node)
        const startNode = nodes.find((n) => n.incomingActions.length === 0);

        return (startNode as MessageNode) || (nodes[0] as MessageNode) || null;
    }

    /**
     * Get node by ID with its actions
     */
    async getNodeWithActions(nodeId: string): Promise<{ node: MessageNode; actions: Action[] } | null> {
        const node = await prisma.messageNode.findUnique({
            where: { id: nodeId },
            include: {
                outgoingActions: {
                    orderBy: { orderIndex: 'asc' },
                },
            },
        });

        if (!node) return null;

        return {
            node: node as MessageNode,
            actions: node.outgoingActions as Action[],
        };
    }

    /**
     * Sleep utility for delays
     */
    private sleep(ms: number): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
}

export const workflowExecutor = new WorkflowExecutor();
