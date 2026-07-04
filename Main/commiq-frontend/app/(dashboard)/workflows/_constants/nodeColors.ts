/**
 * Node Type Colors
 * ================
 * Color configuration for different node types in preview
 */

export const NODE_COLORS = {
    // Message types
    text: { fill: '#3b82f6', stroke: '#2563eb', label: 'T' },           // Blue
    image: { fill: '#10b981', stroke: '#059669', label: 'I' },          // Green
    video: { fill: '#8b5cf6', stroke: '#7c3aed', label: 'V' },          // Purple
    audio: { fill: '#f97316', stroke: '#ea580c', label: 'A' },          // Orange
    document: { fill: '#06b6d4', stroke: '#0891b2', label: 'D' },       // Cyan
    interactive: { fill: '#ec4899', stroke: '#db2777', label: 'X' },    // Pink
    location: { fill: '#eab308', stroke: '#ca8a04', label: 'L' },       // Yellow
    contact: { fill: '#14b8a6', stroke: '#0d9488', label: 'C' },        // Teal
    template: { fill: '#f43f5e', stroke: '#e11d48', label: 'M' },       // Rose
    default: { fill: '#64748b', stroke: '#475569', label: 'N' },        // Slate
} as const;

export type NodeType = keyof typeof NODE_COLORS;

export function getNodeColor(type?: string): typeof NODE_COLORS.default {
    if (!type) return NODE_COLORS.default;
    const key = type.toLowerCase() as NodeType;
    return NODE_COLORS[key] || NODE_COLORS.default;
}
