/**
 * Trigger Edge Builder
 * ====================
 * Creates trigger edges for React Flow
 */

import type { Edge } from '@xyflow/react';
import type { WorkflowNode, WorkflowTrigger } from '../../_lib/types';

/**
 * Create trigger edges connecting triggers to first node
 */
export function createTriggerEdges(
    triggers: WorkflowTrigger[],
    nodes: WorkflowNode[]
): Edge[] {
    if (triggers.length === 0 || nodes.length === 0) return [];

    const firstNodeId = nodes[0].id;

    return triggers.map((_, index) => ({
        id: `trigger-edge-${index}`,
        source: `trigger-${index}`,
        target: firstNodeId,
        sourceHandle: 'trigger-source',
        type: 'workflow',
        animated: true,
        style: {
            stroke: '#8b5cf6',
            strokeWidth: 2,
            strokeDasharray: '5,5',
        },
        data: { isTriggerEdge: true },
    }));
}
