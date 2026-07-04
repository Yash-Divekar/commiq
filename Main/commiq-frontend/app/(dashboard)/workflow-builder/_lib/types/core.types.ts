/**
 * Core Types
 * ==========
 * Position, Dimensions, and Viewport types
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
