/**
 * Tree Positioner
 * ===============
 * Position calculation for tree layout
 */

import type { Position } from '../types';
import type { TreeNode, LayoutOptions } from './treeLayout.types';

/**
 * Calculate positions for all nodes in tree
 */
export function calculatePositions(
    roots: TreeNode[],
    options: LayoutOptions
): Map<string, Position> {
    const positions = new Map<string, Position>();
    const visited = new Set<string>();
    let currentOffset = 0;

    roots.forEach((root) => {
        positionSubtree(root, 0, currentOffset, options, positions, visited);
        currentOffset += root.totalDescendants;
    });

    return positions;
}

/**
 * Recursively position a subtree
 */
function positionSubtree(
    node: TreeNode,
    depth: number,
    verticalOffset: number,
    options: LayoutOptions,
    positions: Map<string, Position>,
    visited: Set<string>
): void {
    if (visited.has(node.id)) return;
    visited.add(node.id);

    const { direction, horizontalSpacing, verticalSpacing, startX, startY } = options;
    const subtreeCenter = verticalOffset + (node.totalDescendants - 1) / 2;

    let x: number, y: number;

    switch (direction) {
        case 'right':
            x = startX + depth * horizontalSpacing;
            y = startY + subtreeCenter * verticalSpacing;
            break;
        case 'left':
            x = startX - depth * horizontalSpacing;
            y = startY + subtreeCenter * verticalSpacing;
            break;
        case 'down':
            x = startX + subtreeCenter * horizontalSpacing;
            y = startY + depth * verticalSpacing;
            break;
        case 'up':
            x = startX + subtreeCenter * horizontalSpacing;
            y = startY - depth * verticalSpacing;
            break;
    }

    positions.set(node.id, { x, y });

    let childOffset = verticalOffset;
    node.children.forEach((child) => {
        positionSubtree(child, depth + 1, childOffset, options, positions, visited);
        childOffset += child.totalDescendants;
    });
}
