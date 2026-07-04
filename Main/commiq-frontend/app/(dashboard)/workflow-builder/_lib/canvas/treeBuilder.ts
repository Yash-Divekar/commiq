/**
 * Tree Builder
 * ============
 * Build tree structure from workflow nodes and actions
 */

import type { WorkflowNode, WorkflowAction } from '../types';
import type { TreeNode } from './treeLayout.types';

/**
 * Build tree from nodes and actions
 */
export function buildTree(
    nodes: WorkflowNode[],
    actions: WorkflowAction[]
): { roots: TreeNode[]; nodeMap: Map<string, TreeNode> } {
    const nodeMap = new Map<string, TreeNode>();

    // Initialize all nodes
    nodes.forEach((node) => {
        nodeMap.set(node.id, {
            id: node.id,
            children: [],
            depth: 0,
            index: 0,
            totalDescendants: 0,
        });
    });

    // Track which nodes have parents
    const hasParent = new Set<string>();

    // Build parent-child relationships
    actions.forEach((action) => {
        if (action.to_message_id) {
            const parentNode = nodeMap.get(action.from_message_id);
            const childNode = nodeMap.get(action.to_message_id);

            if (parentNode && childNode && !parentNode.children.find((c) => c.id === childNode.id)) {
                parentNode.children.push(childNode);
                hasParent.add(action.to_message_id);
            }
        }
    });

    // Find root nodes
    const roots: TreeNode[] = [];
    nodes.forEach((node) => {
        if (!hasParent.has(node.id)) {
            const treeNode = nodeMap.get(node.id);
            if (treeNode) roots.push(treeNode);
        }
    });

    // Fallback for circular dependencies
    if (roots.length === 0 && nodes.length > 0) {
        const firstNode = nodeMap.get(nodes[0].id);
        if (firstNode) roots.push(firstNode);
    }

    return { roots, nodeMap };
}

/**
 * Calculate depths and indices for tree nodes
 */
export function calculateDepthsAndIndices(roots: TreeNode[], visited = new Set<string>()): void {
    const queue: { node: TreeNode; depth: number }[] = roots.map((r, index) => {
        r.index = index;
        return { node: r, depth: 0 };
    });

    while (queue.length > 0) {
        const { node, depth } = queue.shift()!;
        if (visited.has(node.id)) continue;
        visited.add(node.id);
        node.depth = depth;

        node.children.forEach((child, idx) => {
            child.index = idx;
            queue.push({ node: child, depth: depth + 1 });
        });
    }
}

/**
 * Calculate total descendants for subtree sizing
 */
export function calculateSubtreeSizes(node: TreeNode, visited = new Set<string>()): number {
    if (visited.has(node.id)) return 0;
    visited.add(node.id);

    if (node.children.length === 0) {
        node.totalDescendants = 1;
        return 1;
    }

    node.totalDescendants = node.children.reduce(
        (sum, child) => sum + calculateSubtreeSizes(child, visited),
        0
    );

    return node.totalDescendants;
}
