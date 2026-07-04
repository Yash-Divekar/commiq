/**
 * Canvas Config
 * =============
 * Configuration constants for the canvas including node types, edge types, and colors.
 */

import type { DefaultEdgeOptions } from '@xyflow/react';
import { MessageNode, TriggerNode, WorkflowLinkNode } from '../Nodes';
import { WorkflowEdge } from './WorkflowEdge';

// ============================================================================
// Node Types Registration
// ============================================================================

export const nodeTypes = {
    message: MessageNode,
    trigger: TriggerNode,
    workflowLink: WorkflowLinkNode,
} as const;

// ============================================================================
// Edge Types Registration
// ============================================================================

export const edgeTypes = {
    workflow: WorkflowEdge,
} as const;

// Default Edge Options
export const defaultEdgeOptions: DefaultEdgeOptions = {
    type: 'workflow',
    animated: false,
    style: { strokeWidth: 2 },
};

// ============================================================================
// Node Color Map (for minimap)
// ============================================================================

export const NODE_COLOR_MAP: Record<string, string> = {
    // Message types
    text: '#3b82f6',         // blue
    image: '#10b981',        // emerald
    video: '#a855f7',        // purple
    document: '#f59e0b',     // amber
    interactive: '#ec4899',  // pink
    location: '#ef4444',     // red
    audio: '#f97316',        // orange
    contact: '#06b6d4',      // cyan
    template: '#6366f1',     // indigo
    flow: '#14b8a6',         // teal
    // Special nodes
    trigger: '#8b5cf6',      // violet
    workflowLink: '#0d9488', // teal-600
};

export const getNodeColor = (node: { data?: { type?: string }; type?: string }): string => {
    const type = node.data?.type || node.type || 'message';
    return NODE_COLOR_MAP[type] ?? '#64748b';
};
