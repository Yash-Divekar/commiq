/**
 * Node Factory
 * ============
 * Factory functions for creating workflow nodes
 */

import { nanoid } from 'nanoid';
import type { WorkflowNode, MessageType, Position, InteractiveSubtype } from '../../_lib/types';
import { BASE_NODE_DIMENSIONS } from '../../_lib/constants';

/**
 * Create a default node with sensible defaults for each type
 */
export function createDefaultNode(type: MessageType, position: Position): WorkflowNode {
    const now = new Date().toISOString();

    const baseNode: WorkflowNode = {
        id: nanoid(),
        type,
        position,
        status: 'validating',
        created_at: now,
        updated_at: now,
        _dimensions: BASE_NODE_DIMENSIONS,
    };

    switch (type) {
        case 'text':
            return { ...baseNode, body_data: '' };

        case 'image':
        case 'video':
        case 'document':
        case 'audio':
            return { ...baseNode, header_type: type, header_data: '', body_data: '' };

        case 'sticker':
            return { ...baseNode, extra_meta: { url: '' } };

        case 'interactive':
            return { ...baseNode, subtype: 'reply' as InteractiveSubtype, body_data: '' };

        case 'location':
            return { ...baseNode, extra_meta: { latitude: 0, longitude: 0 } };

        case 'contact':
            return { ...baseNode, extra_meta: { contact_name: '', phone_number: '' } };

        case 'reaction':
            return { ...baseNode, extra_meta: { emoji: '👍', message_id: '' } };

        case 'template':
            return { ...baseNode, extra_meta: { template_name: '', language_code: 'en', components: [] } };

        case 'flow':
            return { ...baseNode, extra_meta: { flow_id: '', flow_action: 'navigate' } };

        default:
            return baseNode;
    }
}

/**
 * Create a workflow link node that links to another workflow
 */
export function createWorkflowLinkNode(targetWorkflowId?: string, position?: Position) {
    const now = new Date().toISOString();
    return {
        id: nanoid(),
        type: 'workflowLink' as const,
        position: position ?? { x: 100, y: 100 },
        status: 'valid' as const,
        created_at: now,
        updated_at: now,
        _dimensions: BASE_NODE_DIMENSIONS,
        targetWorkflowId,
    };
}
