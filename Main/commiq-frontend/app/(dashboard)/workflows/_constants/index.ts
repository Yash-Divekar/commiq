/**
 * Workflow List Constants
 * =======================
 * Centralized constants for workflow list page
 */

import type { WorkflowStatus } from '../_types/workflow-list.types';

// Re-export node colors
export * from './nodeColors';

// ============================================================================
// Status Configuration
// ============================================================================

export const STATUS_CONFIG: Record<WorkflowStatus, {
    label: string;
    activeLabel: string;
    bgClass: string;
    textClass: string;
}> = {
    DRAFT: {
        label: 'Draft',
        activeLabel: 'Activate',
        bgClass: 'bg-amber-500/10 hover:bg-amber-500/20',
        textClass: 'text-amber-600 dark:text-amber-400',
    },
    PUBLISHED: {
        label: 'Active',
        activeLabel: 'Deactivate',
        bgClass: 'bg-emerald-500/10 hover:bg-emerald-500/20',
        textClass: 'text-emerald-600 dark:text-emerald-400',
    },
    ARCHIVED: {
        label: 'Archived',
        activeLabel: 'Restore',
        bgClass: 'bg-zinc-500/10 hover:bg-zinc-500/20',
        textClass: 'text-zinc-500 dark:text-zinc-400',
    },
};

// ============================================================================
// Language Labels
// ============================================================================

export const LANGUAGE_LABELS: Record<string, string> = {
    en: 'English',
    hi: 'Hindi',
    es: 'Spanish',
    fr: 'French',
    de: 'German',
    pt: 'Portuguese',
    ar: 'Arabic',
    zh: 'Chinese',
};

// ============================================================================
// Card Layout Configuration
// ============================================================================

export const CARD_CONFIG = {
    minWidth: 320,
    maxWidth: 420,
    previewHeight: 100,
} as const;

// ============================================================================
// Pagination
// ============================================================================

export const PAGINATION = {
    defaultLimit: 12,
    defaultPage: 1,
} as const;
