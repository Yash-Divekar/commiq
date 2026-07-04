/**
 * Node Constants
 * ==============
 * Dimensions and layout for workflow nodes
 */

import type { Dimensions } from '../types';

export const BASE_NODE_DIMENSIONS: Dimensions = {
    width: 280,
    height: 140,
};

export const NODE_LAYOUT = {
    headerHeight: 44,
    bodyHeight: 60,
    footerHeight: 24,
    actionHeight: 36,
    actionSpacing: 8,
    mediaPreviewHeight: 80,
    padding: 12,
} as const;

export const NODE_COLORS = {
    text: {
        bg: 'bg-blue-50 dark:bg-blue-950/50',
        border: 'border-blue-200 dark:border-blue-800',
        icon: 'text-blue-600 dark:text-blue-400',
        iconBg: 'bg-blue-100 dark:bg-blue-900/50',
        accent: 'blue',
    },
    image: {
        bg: 'bg-emerald-50 dark:bg-emerald-950/50',
        border: 'border-emerald-200 dark:border-emerald-800',
        icon: 'text-emerald-600 dark:text-emerald-400',
        iconBg: 'bg-emerald-100 dark:bg-emerald-900/50',
        accent: 'emerald',
    },
    video: {
        bg: 'bg-purple-50 dark:bg-purple-950/50',
        border: 'border-purple-200 dark:border-purple-800',
        icon: 'text-purple-600 dark:text-purple-400',
        iconBg: 'bg-purple-100 dark:bg-purple-900/50',
        accent: 'purple',
    },
    document: {
        bg: 'bg-amber-50 dark:bg-amber-950/50',
        border: 'border-amber-200 dark:border-amber-800',
        icon: 'text-amber-600 dark:text-amber-400',
        iconBg: 'bg-amber-100 dark:bg-amber-900/50',
        accent: 'amber',
    },
    audio: {
        bg: 'bg-orange-50 dark:bg-orange-950/50',
        border: 'border-orange-200 dark:border-orange-800',
        icon: 'text-orange-600 dark:text-orange-400',
        iconBg: 'bg-orange-100 dark:bg-orange-900/50',
        accent: 'orange',
    },
    sticker: {
        bg: 'bg-yellow-50 dark:bg-yellow-950/50',
        border: 'border-yellow-200 dark:border-yellow-800',
        icon: 'text-yellow-600 dark:text-yellow-400',
        iconBg: 'bg-yellow-100 dark:bg-yellow-900/50',
        accent: 'yellow',
    },
    interactive: {
        bg: 'bg-pink-50 dark:bg-pink-950/50',
        border: 'border-pink-200 dark:border-pink-800',
        icon: 'text-pink-600 dark:text-pink-400',
        iconBg: 'bg-pink-100 dark:bg-pink-900/50',
        accent: 'pink',
    },
    location: {
        bg: 'bg-red-50 dark:bg-red-950/50',
        border: 'border-red-200 dark:border-red-800',
        icon: 'text-red-600 dark:text-red-400',
        iconBg: 'bg-red-100 dark:bg-red-900/50',
        accent: 'red',
    },
    contact: {
        bg: 'bg-cyan-50 dark:bg-cyan-950/50',
        border: 'border-cyan-200 dark:border-cyan-800',
        icon: 'text-cyan-600 dark:text-cyan-400',
        iconBg: 'bg-cyan-100 dark:bg-cyan-900/50',
        accent: 'cyan',
    },
    reaction: {
        bg: 'bg-rose-50 dark:bg-rose-950/50',
        border: 'border-rose-200 dark:border-rose-800',
        icon: 'text-rose-600 dark:text-rose-400',
        iconBg: 'bg-rose-100 dark:bg-rose-900/50',
        accent: 'rose',
    },
    template: {
        bg: 'bg-indigo-50 dark:bg-indigo-950/50',
        border: 'border-indigo-200 dark:border-indigo-800',
        icon: 'text-indigo-600 dark:text-indigo-400',
        iconBg: 'bg-indigo-100 dark:bg-indigo-900/50',
        accent: 'indigo',
    },
    flow: {
        bg: 'bg-teal-50 dark:bg-teal-950/50',
        border: 'border-teal-200 dark:border-teal-800',
        icon: 'text-teal-600 dark:text-teal-400',
        iconBg: 'bg-teal-100 dark:bg-teal-900/50',
        accent: 'teal',
    },
} as const;
