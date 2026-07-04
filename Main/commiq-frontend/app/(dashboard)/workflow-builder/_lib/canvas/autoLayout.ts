/**
 * Auto Layout System
 * ==================
 * Automatically positions workflow nodes when loading from DB.
 * Uses tree layout algorithm with collision resolution.
 */

import type { WorkflowNode, WorkflowAction, Position } from '../types';
import { calculateTreeLayout } from '../treeLayout';
import {
    resolveAllOverlaps,
    DEFAULT_POSITIONING_OPTIONS,
    type PositioningOptions
} from './positioningEngine';

// ============================================================================
// Types
// ============================================================================

export interface AutoLayoutOptions extends Partial<PositioningOptions> {
    direction?: 'right' | 'down' | 'left' | 'up';
    horizontalSpacing?: number;
    verticalSpacing?: number;
    startX?: number;
    startY?: number;
}

export const DEFAULT_AUTO_LAYOUT_OPTIONS: AutoLayoutOptions = {
    direction: 'right',
    horizontalSpacing: 350,
    verticalSpacing: 150,
    startX: 100,
    startY: 100,
    ...DEFAULT_POSITIONING_OPTIONS,
};

// ============================================================================
// Layout Detection
// ============================================================================

/**
 * Check if nodes need auto-layout
 * Returns true if:
 * - All nodes are at origin (0,0)
 * - Multiple nodes have same position
 * - Nodes have no valid positions
 */
export function needsAutoLayout(nodes: WorkflowNode[]): boolean {
    if (nodes.length <= 1) return false;

    // Check if all nodes are at origin
    const allAtOrigin = nodes.every(
        (node) => node.position.x === 0 && node.position.y === 0
    );
    if (allAtOrigin) return true;

    // Check for duplicate positions
    const positions = new Set<string>();
    for (const node of nodes) {
        const key = `${Math.round(node.position.x)},${Math.round(node.position.y)}`;
        if (positions.has(key)) return true;
        positions.add(key);
    }

    return false;
}

// ============================================================================
// Auto Layout
// ============================================================================

/**
 * Apply automatic tree layout to nodes
 * Returns nodes with updated positions
 */
export function applyAutoLayout(
    nodes: WorkflowNode[],
    actions: WorkflowAction[],
    options: AutoLayoutOptions = DEFAULT_AUTO_LAYOUT_OPTIONS
): WorkflowNode[] {
    if (nodes.length === 0) return nodes;

    const mergedOptions = { ...DEFAULT_AUTO_LAYOUT_OPTIONS, ...options };

    // Calculate tree layout positions
    const layoutPositions = calculateTreeLayout(nodes, actions, {
        direction: mergedOptions.direction,
        horizontalSpacing: mergedOptions.horizontalSpacing,
        verticalSpacing: mergedOptions.verticalSpacing,
        startX: mergedOptions.startX,
        startY: mergedOptions.startY,
        nodeWidth: mergedOptions.nodeWidth!,
        nodeHeight: mergedOptions.nodeHeight!,
    });

    // Apply positions to nodes
    const positionedNodes = nodes.map((node) => ({
        ...node,
        position: layoutPositions.get(node.id) || node.position,
    }));

    // Resolve any remaining overlaps
    const finalPositions = resolveAllOverlaps(positionedNodes, {
        nodeWidth: mergedOptions.nodeWidth!,
        nodeHeight: mergedOptions.nodeHeight!,
        padding: mergedOptions.padding!,
        gridSize: mergedOptions.gridSize,
        snapToGrid: mergedOptions.snapToGrid,
    });

    // Apply final positions
    return positionedNodes.map((node) => ({
        ...node,
        position: finalPositions.get(node.id) || node.position,
    }));
}

/**
 * Apply layout to specific nodes only
 * Useful for adding new nodes to existing layout
 */
export function layoutNewNodes(
    existingNodes: WorkflowNode[],
    newNodes: WorkflowNode[],
    actions: WorkflowAction[],
    options: AutoLayoutOptions = DEFAULT_AUTO_LAYOUT_OPTIONS
): WorkflowNode[] {
    const allNodes = [...existingNodes, ...newNodes];
    const layoutedNodes = applyAutoLayout(allNodes, actions, options);

    // Return only the new nodes with updated positions
    const newNodeIds = new Set(newNodes.map((n) => n.id));
    return layoutedNodes.filter((n) => newNodeIds.has(n.id));
}

/**
 * Center nodes in viewport
 */
export function centerNodesInViewport(
    nodes: WorkflowNode[],
    viewportWidth: number,
    viewportHeight: number,
    options: Partial<PositioningOptions> = {}
): WorkflowNode[] {
    if (nodes.length === 0) return nodes;

    const { nodeWidth = 280, nodeHeight = 150 } = options;

    // Calculate bounding box
    let minX = Infinity, minY = Infinity;
    let maxX = -Infinity, maxY = -Infinity;

    for (const node of nodes) {
        minX = Math.min(minX, node.position.x);
        minY = Math.min(minY, node.position.y);
        maxX = Math.max(maxX, node.position.x + nodeWidth);
        maxY = Math.max(maxY, node.position.y + nodeHeight);
    }

    const contentWidth = maxX - minX;
    const contentHeight = maxY - minY;

    // Calculate offset to center
    const offsetX = (viewportWidth - contentWidth) / 2 - minX;
    const offsetY = (viewportHeight - contentHeight) / 2 - minY;

    // Apply offset
    return nodes.map((node) => ({
        ...node,
        position: {
            x: node.position.x + offsetX,
            y: node.position.y + offsetY,
        },
    }));
}
