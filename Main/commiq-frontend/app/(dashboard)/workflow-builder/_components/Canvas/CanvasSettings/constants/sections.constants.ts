/**
 * Canvas Settings - Section Constants
 * ====================================
 * Settings sections and level options
 */

import { Grid3X3, Zap, CornerDownRight, Box, LayoutGrid, BarChart2 } from 'lucide-react';

export const SETTINGS_SECTIONS = [
    { id: 'canvas', label: 'Canvas', icon: Grid3X3 },
    { id: 'triggers', label: 'Triggers', icon: Zap },
    { id: 'connections', label: 'Connections', icon: CornerDownRight },
    { id: 'nodes', label: 'Nodes', icon: Box },
    { id: 'layout', label: 'Layout', icon: LayoutGrid },
    { id: 'stats', label: 'Statistics', icon: BarChart2 },
] as const;

export type SectionId = (typeof SETTINGS_SECTIONS)[number]['id'];

export const LEVEL_OPTIONS = [
    { value: 0, label: 'None' },
    { value: 1, label: 'Level 1' },
    { value: 2, label: 'Level 2' },
    { value: 3, label: 'Level 3' },
    { value: 4, label: 'Level 4' },
    { value: 5, label: 'Level 5' },
    { value: 6, label: 'Level 6' },
    { value: 7, label: 'Level 7' },
    { value: 8, label: 'Level 8' },
    { value: 9, label: 'Level 9' },
    { value: 10, label: 'Level 10' },
];

export const ZOOM_OPTIONS = [
    { value: 25, label: '25%' },
    { value: 50, label: '50%' },
    { value: 75, label: '75%' },
    { value: 100, label: '100%' },
    { value: 125, label: '125%' },
    { value: 150, label: '150%' },
    { value: 200, label: '200%' },
];
