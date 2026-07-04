/**
 * Trigger Node Builder
 * ====================
 * Creates trigger nodes for React Flow
 */

import type { Node } from '@xyflow/react';
import type { WorkflowNode, WorkflowTrigger, TriggerNodeData } from '../../_lib/types';

export type TriggerFlowNode = Node<TriggerNodeData, 'trigger'>;

/**
 * Create trigger nodes from workflow triggers
 */
export function createTriggerNodes(
    triggers: WorkflowTrigger[],
    nodes: WorkflowNode[],
    triggerSpacing: number
): TriggerFlowNode[] {
    if (triggers.length === 0) return [];

    const firstNode = nodes[0];
    const triggerBaseX = (firstNode?.position.x ?? 100) - 180;
    const triggerBaseY = firstNode?.position.y ?? 100;

    return triggers.map((trigger, index) => ({
        id: `trigger-${index}`,
        type: 'trigger' as const,
        position: {
            x: triggerBaseX,
            y: triggerBaseY + index * triggerSpacing,
        },
        data: {
            trigger,
            timestamp: new Date().toISOString(),
        } as TriggerNodeData,
        draggable: true,
        selectable: true,
        selected: false,
    }));
}
