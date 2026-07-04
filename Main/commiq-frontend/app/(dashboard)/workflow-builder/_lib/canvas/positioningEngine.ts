/**
 * Canvas Positioning Engine
 * =========================
 * Handles node collision detection and automatic repositioning.
 * Ensures nodes don't overlap and are placed in valid positions.
 */

import type { WorkflowNode, Position } from '../types';

// ============================================================================
// Types
// ============================================================================

export interface PositioningOptions {
    nodeWidth: number;
    nodeHeight: number;
    padding: number;
    gridSize?: number;
    snapToGrid?: boolean;
}

export const DEFAULT_POSITIONING_OPTIONS: PositioningOptions = {
    nodeWidth: 280,
    nodeHeight: 150,
    padding: 20,
    gridSize: 20,
    snapToGrid: true,
};

// ============================================================================
// Grid Snapping
// ============================================================================

/**
 * Snap position to grid
 */
export function snapToGrid(position: Position, gridSize: number): Position {
    return {
        x: Math.round(position.x / gridSize) * gridSize,
        y: Math.round(position.y / gridSize) * gridSize,
    };
}

// ============================================================================
// Collision Detection
// ============================================================================

/**
 * Check if two rectangles overlap
 */
export function rectsOverlap(
    pos1: Position,
    pos2: Position,
    width1: number,
    height1: number,
    width2: number,
    height2: number,
    padding: number = 0
): boolean {
    const left1 = pos1.x - padding;
    const right1 = pos1.x + width1 + padding;
    const top1 = pos1.y - padding;
    const bottom1 = pos1.y + height1 + padding;

    const left2 = pos2.x;
    const right2 = pos2.x + width2;
    const top2 = pos2.y;
    const bottom2 = pos2.y + height2;

    return !(right1 <= left2 || left1 >= right2 || bottom1 <= top2 || top1 >= bottom2);
}

/**
 * Check if a position overlaps with any existing node
 */
export function checkOverlap(
    position: Position,
    nodes: WorkflowNode[],
    excludeNodeId?: string,
    options: PositioningOptions = DEFAULT_POSITIONING_OPTIONS
): boolean {
    const { nodeWidth, nodeHeight, padding } = options;

    return nodes.some((node) => {
        if (node.id === excludeNodeId) return false;

        return rectsOverlap(
            position,
            node.position,
            nodeWidth,
            nodeHeight,
            nodeWidth,
            nodeHeight,
            padding
        );
    });
}

// ============================================================================
// Position Finding
// ============================================================================

/**
 * Find nearest free position using spiral search pattern
 */
export function findNearestFreePosition(
    targetPosition: Position,
    existingNodes: WorkflowNode[],
    excludeNodeId?: string,
    options: PositioningOptions = DEFAULT_POSITIONING_OPTIONS
): Position {
    const { nodeWidth, nodeHeight, padding, gridSize, snapToGrid: shouldSnap } = options;

    // Start with snapped position if enabled
    let basePos = shouldSnap && gridSize
        ? snapToGrid(targetPosition, gridSize)
        : targetPosition;

    // If no overlap, return the position
    if (!checkOverlap(basePos, existingNodes, excludeNodeId, options)) {
        return basePos;
    }

    // Spiral search for free position
    const step = nodeWidth + padding;
    const maxIterations = 100;
    let x = 0, y = 0;
    let dx = 0, dy = -1;

    for (let i = 0; i < maxIterations * maxIterations; i++) {
        const testPos: Position = {
            x: basePos.x + x * step,
            y: basePos.y + y * step,
        };

        const snappedPos = shouldSnap && gridSize
            ? snapToGrid(testPos, gridSize)
            : testPos;

        if (!checkOverlap(snappedPos, existingNodes, excludeNodeId, options)) {
            return snappedPos;
        }

        // Spiral movement
        if (x === y || (x < 0 && x === -y) || (x > 0 && x === 1 - y)) {
            [dx, dy] = [-dy, dx];
        }
        x += dx;
        y += dy;
    }

    // Fallback: place far to the right
    return {
        x: basePos.x + maxIterations * step,
        y: basePos.y,
    };
}

/**
 * Reposition a single node to avoid overlaps
 */
export function repositionNode(
    node: WorkflowNode,
    allNodes: WorkflowNode[],
    options: PositioningOptions = DEFAULT_POSITIONING_OPTIONS
): Position {
    return findNearestFreePosition(node.position, allNodes, node.id, options);
}

/**
 * Resolve all overlapping nodes in the canvas
 * Returns a map of nodeId -> new position
 */
export function resolveAllOverlaps(
    nodes: WorkflowNode[],
    options: PositioningOptions = DEFAULT_POSITIONING_OPTIONS
): Map<string, Position> {
    const newPositions = new Map<string, Position>();
    const processedNodes: WorkflowNode[] = [];

    // Process nodes in order, placing each one avoiding all previously placed
    for (const node of nodes) {
        const currentPos = newPositions.get(node.id) || node.position;

        // Check against already processed nodes
        if (checkOverlap(currentPos, processedNodes, undefined, options)) {
            const newPos = findNearestFreePosition(
                currentPos,
                processedNodes,
                undefined,
                options
            );
            newPositions.set(node.id, newPos);
            processedNodes.push({ ...node, position: newPos });
        } else {
            processedNodes.push({ ...node, position: currentPos });
        }
    }

    return newPositions;
}

/**
 * Get bounding box of all nodes
 */
export function getNodesBoundingBox(
    nodes: WorkflowNode[],
    options: PositioningOptions = DEFAULT_POSITIONING_OPTIONS
): { minX: number; minY: number; maxX: number; maxY: number; width: number; height: number } {
    if (nodes.length === 0) {
        return { minX: 0, minY: 0, maxX: 0, maxY: 0, width: 0, height: 0 };
    }

    const { nodeWidth, nodeHeight } = options;

    let minX = Infinity, minY = Infinity;
    let maxX = -Infinity, maxY = -Infinity;

    for (const node of nodes) {
        minX = Math.min(minX, node.position.x);
        minY = Math.min(minY, node.position.y);
        maxX = Math.max(maxX, node.position.x + nodeWidth);
        maxY = Math.max(maxY, node.position.y + nodeHeight);
    }

    return {
        minX, minY, maxX, maxY,
        width: maxX - minX,
        height: maxY - minY,
    };
}
