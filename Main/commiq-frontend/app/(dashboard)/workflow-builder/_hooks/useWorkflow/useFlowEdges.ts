/**
 * Flow Edge Converter
 * ===================
 * Converts WorkflowAction to React Flow Edge format
 */

import type { Edge } from '@xyflow/react';
import type { WorkflowAction } from '../../_lib/types';

export type FlowEdge = Edge<{ action: WorkflowAction }>;

/**
 * Convert WorkflowAction to React Flow Edge
 */
export function toFlowEdge(action: WorkflowAction): FlowEdge | null {
    if (!action.to_message_id) return null;

    return {
        id: `edge-${action.id}`,
        source: action.from_message_id,
        target: action.to_message_id,
        sourceHandle: action.id,
        type: 'workflow',
        animated: false,
        data: { action },
        style: {
            strokeWidth: 2,
        },
    };
}

/**
 * Convert multiple actions to flow edges
 */
export function toFlowEdges(actions: WorkflowAction[]): FlowEdge[] {
    return actions
        .map(toFlowEdge)
        .filter((edge): edge is FlowEdge => edge !== null);
}
