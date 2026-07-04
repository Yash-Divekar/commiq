/**
 * Canvas Settings - Edge/Node Constants
 * ======================================
 * Edge and node appearance options
 */

import type { EdgeLineStyle, EdgePathType, NodeCornerRadius, NodeShadow } from '../../../../_store/canvasSettingsStore';

export const LINE_STYLES: { value: EdgeLineStyle; label: string }[] = [
    { value: 'solid', label: 'Solid' },
    { value: 'dashed', label: 'Dashed' },
    { value: 'dotted', label: 'Dotted' },
];

export const PATH_TYPES: { value: EdgePathType; label: string }[] = [
    { value: 'bezier', label: 'Curved' },
    { value: 'smoothstep', label: 'Smooth Step' },
    { value: 'step', label: 'Step' },
    { value: 'straight', label: 'Straight' },
];

export const EDGE_WEIGHT_OPTIONS = [
    { value: 1, label: 'Thin' },
    { value: 2, label: 'Normal' },
    { value: 3, label: 'Medium' },
    { value: 4, label: 'Thick' },
    { value: 5, label: 'Heavy' },
];

export const CORNER_RADIUS: { value: NodeCornerRadius; label: string }[] = [
    { value: 'none', label: 'None' },
    { value: 'sm', label: 'Small' },
    { value: 'md', label: 'Medium' },
    { value: 'lg', label: 'Large' },
    { value: 'xl', label: 'Extra Large' },
];

export const SHADOW_OPTIONS: { value: NodeShadow; label: string }[] = [
    { value: 'none', label: 'None' },
    { value: 'sm', label: 'Small' },
    { value: 'md', label: 'Medium' },
    { value: 'lg', label: 'Large' },
];

export const NODE_WIDTH_OPTIONS = [
    { value: 200, label: 'Narrow' },
    { value: 240, label: 'Small' },
    { value: 280, label: 'Normal' },
    { value: 320, label: 'Wide' },
    { value: 360, label: 'Extra Wide' },
    { value: 400, label: 'Maximum' },
];

export const OVERLAP_PADDING_OPTIONS = [
    { value: 10, label: 'Minimal' },
    { value: 20, label: 'Small' },
    { value: 30, label: 'Normal' },
    { value: 40, label: 'Large' },
    { value: 50, label: 'Extra Large' },
];
