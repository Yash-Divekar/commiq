/**
 * Tree Layout Types
 * =================
 * Type definitions for tree layout algorithm
 */

export interface TreeNode {
    id: string;
    children: TreeNode[];
    depth: number;
    index: number;
    totalDescendants: number;
}

export interface LayoutOptions {
    direction: 'right' | 'down' | 'left' | 'up';
    horizontalSpacing: number;
    verticalSpacing: number;
    startX: number;
    startY: number;
    nodeWidth: number;
    nodeHeight: number;
}

export const DEFAULT_LAYOUT_OPTIONS: LayoutOptions = {
    direction: 'right',
    horizontalSpacing: 350,
    verticalSpacing: 150,
    startX: 100,
    startY: 100,
    nodeWidth: 280,
    nodeHeight: 200,
};
