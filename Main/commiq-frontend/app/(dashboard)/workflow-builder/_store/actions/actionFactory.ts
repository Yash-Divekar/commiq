/**
 * Action Factory
 * ==============
 * Factory functions for creating workflow actions
 */

import { nanoid } from 'nanoid';
import type { WorkflowAction, ActionType } from '../../_lib/types';

/**
 * Create a default action for a node
 */
export function createDefaultAction(
    fromNodeId: string,
    actionType: ActionType = 'reply'
): WorkflowAction {
    const now = new Date().toISOString();

    return {
        id: nanoid(),
        from_message_id: fromNodeId,
        action_type: actionType,
        title: 'Button',
        created_at: now,
        updated_at: now,
    };
}
