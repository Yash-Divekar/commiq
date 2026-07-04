/**
 * Node Positioning Utilities
 * ==========================
 * Collision detection and position finding for nodes
 */

import type { WorkflowNode, Position } from '../../_lib/types';
import { BASE_NODE_DIMENSIONS } from '../../_lib/constants';

const PADDING = 20;
const NODE_WIDTH = BASE_NODE_DIMENSIONS.width + PADDING;
const NODE_HEIGHT = BASE_NODE_DIMENSIONS.height + PADDING;

/**
 * Check if two rectangles overlap
 */
export function rectsOverlap(
    pos1: Position,
    pos2: Position,
    w1 = NODE_WIDTH,
    h1 = NODE_HEIGHT,
    w2 = NODE_WIDTH,
    h2 = NODE_HEIGHT
): boolean {
    return !(
        pos1.x + w1 <= pos2.x ||
        pos1.x >= pos2.x + w2 ||
        pos1.y + h1 <= pos2.y ||
        pos1.y >= pos2.y + h2
    );
}

/**
 * Find a free position avoiding all existing nodes
 */
export function findFreePosition(nodes: WorkflowNode[], basePosition: Position): Position {
    let candidatePos = { ...basePosition };
    let iterations = 0;
    const maxIterations = 100;

    while (iterations < maxIterations) {
        let hasOverlap = false;

        for (const node of nodes) {
            if (rectsOverlap(candidatePos, node.position)) {
                hasOverlap = true;
                // Move right and down
                candidatePos = {
                    x: candidatePos.x + NODE_WIDTH,
                    y: candidatePos.y,
                };
                break;
            }
        }

        if (!hasOverlap) {
            return candidatePos;
        }

        iterations++;

        // After trying horizontal, try vertical
        if (iterations % 10 === 0) {
            candidatePos = {
                x: basePosition.x,
                y: basePosition.y + (iterations / 10) * NODE_HEIGHT,
            };
        }
    }

    return candidatePos;
}

/**
 * Reposition a node to avoid overlapping with others
 */
export function repositionNodeToAvoidOverlap(
    nodeId: string,
    nodes: WorkflowNode[]
): Position | null {
    const node = nodes.find((n) => n.id === nodeId);
    if (!node) return null;

    const otherNodes = nodes.filter((n) => n.id !== nodeId);

    // Check if overlap exists
    const hasOverlap = otherNodes.some((other) =>
        rectsOverlap(node.position, other.position)
    );

    if (!hasOverlap) return null;

    return findFreePosition(otherNodes, node.position);
}

/**
 * Calculate center position in viewport
 */
export function calculateCenterPosition(
    viewport: { x: number; y: number; zoom: number },
    canvasSize: { width: number; height: number }
): Position {
    const { width, height } = canvasSize;
    const { x: vx, y: vy, zoom } = viewport;

    return {
        x: (width / 2 - vx) / zoom - BASE_NODE_DIMENSIONS.width / 2,
        y: (height / 2 - vy) / zoom - BASE_NODE_DIMENSIONS.height / 2,
    };
}
