/**
 * Connection Utilities
 * ====================
 * Utilities for managing action connections
 */

import type { WorkflowAction } from '../../_lib/types';

/**
 * Check if an action is already connected
 */
export function isActionConnected(action: WorkflowAction): boolean {
    return !!action.to_message_id;
}

/**
 * Check if connecting would create a circular reference
 */
export function wouldCreateCircularConnection(
    actions: WorkflowAction[],
    fromNodeId: string,
    toNodeId: string
): boolean {
    // Check if target node has an action that leads back to source
    const visited = new Set<string>();
    const queue = [toNodeId];

    while (queue.length > 0) {
        const currentId = queue.shift()!;
        if (currentId === fromNodeId) return true;
        if (visited.has(currentId)) continue;
        visited.add(currentId);

        // Find actions that originate from this node
        const outgoingActions = actions.filter((a) => a.from_message_id === currentId);
        for (const action of outgoingActions) {
            if (action.to_message_id) {
                queue.push(action.to_message_id);
            }
        }
    }

    return false;
}

/**
 * Check if connecting to self
 */
export function isSelfConnection(fromNodeId: string, toNodeId: string): boolean {
    return fromNodeId === toNodeId;
}

/**
 * Get all incoming connections to a node
 */
export function getIncomingConnections(
    actions: WorkflowAction[],
    nodeId: string
): WorkflowAction[] {
    return actions.filter((a) => a.to_message_id === nodeId);
}

/**
 * Get all outgoing connections from a node
 */
export function getOutgoingConnections(
    actions: WorkflowAction[],
    nodeId: string
): WorkflowAction[] {
    return actions.filter((a) => a.from_message_id === nodeId);
}

/**
 * Check if a connection already exists between two nodes
 */
export function connectionExists(
    actions: WorkflowAction[],
    fromNodeId: string,
    toNodeId: string
): boolean {
    return actions.some(
        (a) => a.from_message_id === fromNodeId && a.to_message_id === toNodeId
    );
}
