/**
 * Canvas Types
 * ============
 * Types for canvas positioning and viewport
 */

export interface Position {
    x: number;
    y: number;
}

export interface Dimensions {
    width: number;
    height: number;
}

export interface Viewport {
    x: number;
    y: number;
    zoom: number;
}

export interface BoundingBox {
    minX: number;
    minY: number;
    maxX: number;
    maxY: number;
    width: number;
    height: number;
}
