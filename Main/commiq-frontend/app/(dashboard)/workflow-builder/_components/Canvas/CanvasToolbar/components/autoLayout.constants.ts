/**
 * Auto Layout - Constants and Utilities
 * ======================================
 * Layout direction options and spacing utilities.
 */

import { ArrowRight, ArrowDown, ArrowLeft, ArrowUp } from 'lucide-react';

// ============================================================================
// Types
// ============================================================================

export type LayoutDirection = 'right' | 'down' | 'left' | 'up';

// ============================================================================
// Layout Direction Options
// ============================================================================

export const LAYOUT_DIRECTIONS = [
    { value: 'right' as const, label: 'Left to Right', icon: ArrowRight },
    { value: 'down' as const, label: 'Top to Bottom', icon: ArrowDown },
    { value: 'left' as const, label: 'Right to Left', icon: ArrowLeft },
    { value: 'up' as const, label: 'Bottom to Top', icon: ArrowUp },
];

// ============================================================================
// Spacing Configuration
// ============================================================================

const SPACING_CONFIG = {
    horizontal: { min: 350, max: 600 },
    vertical: { min: 200, max: 400 },
};

// ============================================================================
// Spacing Level Utilities
// ============================================================================

export const getSpacingValue = (level: number, type: 'horizontal' | 'vertical'): number => {
    const { min, max } = SPACING_CONFIG[type];
    return min + ((max - min) / 9) * (level - 1);
};

export const getSpacingLevel = (value: number, type: 'horizontal' | 'vertical'): number => {
    const { min, max } = SPACING_CONFIG[type];
    const clamped = Math.max(min, Math.min(max, value));
    return Math.round(((clamped - min) / (max - min)) * 9) + 1;
};
