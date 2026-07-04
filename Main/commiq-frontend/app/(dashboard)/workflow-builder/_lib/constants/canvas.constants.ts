/**
 * Canvas Constants
 * ================
 * Configuration for the workflow canvas
 */

export const CANVAS_CONFIG = {
    MIN_ZOOM: 0.2,
    MAX_ZOOM: 3,
    DEFAULT_ZOOM: 1,
    ZOOM_STEP: 0.15,
    GRID_SIZE: 20,
    SNAP_GRID: [20, 20] as [number, number],
} as const;

export const LAYOUT_DIRECTION = {
    LEFT_TO_RIGHT: 'LR',
    RIGHT_TO_LEFT: 'RL',
    TOP_TO_BOTTOM: 'TB',
    BOTTOM_TO_TOP: 'BT',
} as const;

export type LayoutDirection = (typeof LAYOUT_DIRECTION)[keyof typeof LAYOUT_DIRECTION];

export const LAYOUT_SPACING = {
    horizontal: 150,
    vertical: 80,
} as const;

export const ANIMATION = {
    fast: 150,
    normal: 200,
    slow: 300,
} as const;
