/**
 * Tree Layout Algorithm (Refactored)
 * ==================================
 * Main tree layout function using modular utilities
 */

import type { WorkflowNode, WorkflowAction, Position } from '../types';
import type { LayoutOptions } from './treeLayout.types';
import { DEFAULT_LAYOUT_OPTIONS } from './treeLayout.types';
import { buildTree, calculateDepthsAndIndices, calculateSubtreeSizes } from './treeBuilder';
import { calculatePositions } from './treePositioner';

/**
 * Calculate tree layout positions for workflow nodes
 */
export function calculateTreeLayout(
    nodes: WorkflowNode[],
    actions: WorkflowAction[],
    options: Partial<LayoutOptions> = {}
): Map<string, Position> {
    if (nodes.length === 0) return new Map();

    const mergedOptions: LayoutOptions = { ...DEFAULT_LAYOUT_OPTIONS, ...options };

    // Step 1: Build tree structure
    const { roots, nodeMap } = buildTree(nodes, actions);
    if (roots.length === 0) return new Map();

    // Step 2: Calculate depths and indices
    calculateDepthsAndIndices(roots);

    // Step 3: Calculate subtree sizes for spacing
    roots.forEach((root) => calculateSubtreeSizes(root));

    // Step 4: Calculate positions
    const positions = calculatePositions(roots, mergedOptions);

    // Step 5: Handle orphan nodes
    const positionedIds = new Set(positions.keys());
    let orphanOffset = 0;

    nodes.forEach((node) => {
        if (!positionedIds.has(node.id)) {
            const maxY = Math.max(...Array.from(positions.values()).map((p) => p.y), mergedOptions.startY);
            positions.set(node.id, {
                x: mergedOptions.startX,
                y: maxY + mergedOptions.verticalSpacing + orphanOffset * mergedOptions.verticalSpacing,
            });
            orphanOffset++;
        }
    });

    return positions;
}

// Re-export types
export type { TreeNode, LayoutOptions } from './treeLayout.types';
