/**
 * Canvas Settings - Layout & Trigger Constants
 * =============================================
 * Layout and trigger appearance options
 */

import { ArrowRight, ArrowDown, ArrowLeft, ArrowUp } from 'lucide-react';
import type { TriggerStyle, TriggerPanelDisplay } from '../../../../_store/canvasSettingsStore';

export const LAYOUT_DIRECTIONS = [
    { value: 'right' as const, label: 'Left → Right', icon: ArrowRight },
    { value: 'down' as const, label: 'Top → Bottom', icon: ArrowDown },
    { value: 'left' as const, label: 'Right → Left', icon: ArrowLeft },
    { value: 'up' as const, label: 'Bottom → Top', icon: ArrowUp },
];

export const TRIGGER_STYLES: { value: TriggerStyle; label: string }[] = [
    { value: 'chip', label: 'Half Pill' },
    { value: 'badge', label: 'Flow Badge' },
];

export const TRIGGER_PANEL_DISPLAYS: { value: TriggerPanelDisplay; label: string }[] = [
    { value: 'chips', label: 'Chips' },
    { value: 'grouped', label: 'Grouped' },
];

export const TRIGGER_SPACING_OPTIONS = [
    { value: 40, label: 'Tight' },
    { value: 55, label: 'Compact' },
    { value: 70, label: 'Normal' },
    { value: 85, label: 'Relaxed' },
    { value: 100, label: 'Loose' },
    { value: 120, label: 'Wide' },
];

export const HORIZONTAL_SPACING_OPTIONS = [
    { value: 1, label: 'Tight', px: 250 },
    { value: 2, label: 'Compact', px: 280 },
    { value: 3, label: 'Small', px: 310 },
    { value: 4, label: 'Normal', px: 350 },
    { value: 5, label: 'Medium', px: 380 },
    { value: 6, label: 'Relaxed', px: 410 },
    { value: 7, label: 'Wide', px: 440 },
    { value: 8, label: 'Spacious', px: 470 },
    { value: 9, label: 'Very Wide', px: 500 },
    { value: 10, label: 'Maximum', px: 550 },
];

export const VERTICAL_SPACING_OPTIONS = [
    { value: 1, label: 'Tight', px: 100 },
    { value: 2, label: 'Compact', px: 120 },
    { value: 3, label: 'Small', px: 140 },
    { value: 4, label: 'Normal', px: 160 },
    { value: 5, label: 'Medium', px: 180 },
    { value: 6, label: 'Relaxed', px: 200 },
    { value: 7, label: 'Wide', px: 220 },
    { value: 8, label: 'Spacious', px: 250 },
    { value: 9, label: 'Very Wide', px: 280 },
    { value: 10, label: 'Maximum', px: 320 },
];

export const getSpacingLevel = (px: number, type: 'horizontal' | 'vertical') => {
    const options = type === 'horizontal' ? HORIZONTAL_SPACING_OPTIONS : VERTICAL_SPACING_OPTIONS;
    let closest = options[0];
    let minDiff = Math.abs(px - closest.px);
    for (const opt of options) {
        const diff = Math.abs(px - opt.px);
        if (diff < minDiff) { minDiff = diff; closest = opt; }
    }
    return closest.value;
};

export const getSpacingValue = (level: number, type: 'horizontal' | 'vertical') => {
    const options = type === 'horizontal' ? HORIZONTAL_SPACING_OPTIONS : VERTICAL_SPACING_OPTIONS;
    return options.find(o => o.value === level)?.px ?? (type === 'horizontal' ? 350 : 160);
};
