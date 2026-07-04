/**
 * Flow Node Converter
 * ===================
 * Converts WorkflowNode to React Flow Node format
 */

import type { Node } from '@xyflow/react';
import type { WorkflowNode, WorkflowAction, FlowNodeData } from '../../_lib/types';
import { BASE_NODE_DIMENSIONS } from '../../_lib/constants';

export type FlowNode = Node<FlowNodeData, 'message' | 'trigger'>;

/**
 * Convert WorkflowNode to React Flow Node
 */
export function toFlowNode(
    node: WorkflowNode,
    actions: WorkflowAction[],
    validationErrors: Record<string, unknown[]>,
    selectedNodeId?: string | null
): FlowNode {
    const nodeActions = actions.filter((a) => a.from_message_id === node.id);
    const errors = validationErrors[node.id] || [];

    return {
        id: node.id,
        type: 'message',
        position: node.position,
        data: {
            type: node.type,
            subtype: node.subtype,
            header_type: node.header_type,
            header_data: node.header_data,
            body_data: node.body_data,
            footer_data: node.footer_data,
            extra_meta: node.extra_meta,
            status: node.status,
            actions: nodeActions,
            validationErrors: errors as FlowNodeData['validationErrors'],
        },
        width: node._dimensions?.width ?? BASE_NODE_DIMENSIONS.width,
        height: node._dimensions?.height ?? BASE_NODE_DIMENSIONS.height,
        selected: node.id === selectedNodeId,
    };
}

/**
 * Convert multiple nodes to flow nodes
 */
export function toFlowNodes(
    nodes: WorkflowNode[],
    actions: WorkflowAction[],
    validationErrors: Record<string, unknown[]>,
    selectedNodeId?: string | null
): FlowNode[] {
    return nodes.map((node) => toFlowNode(node, actions, validationErrors, selectedNodeId));
}
