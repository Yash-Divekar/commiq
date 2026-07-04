/**
 * Workflow Form Constants
 * =======================
 * Constants, types, and color mappings for workflow form components.
 */

import type { TriggerType } from '../../../../_lib/types';

// ============================================================================
// Trigger Type Options
// ============================================================================

export const TRIGGER_TYPES: { value: TriggerType; label: string }[] = [
    { value: 'literal', label: 'Exact Match' },
    { value: 'starts_with', label: 'Starts With' },
    { value: 'ends_with', label: 'Ends With' },
    { value: 'contains', label: 'Contains' },
    { value: 'event', label: 'Event' },
];

// ============================================================================
// Trigger Type Colors
// ============================================================================

export const TRIGGER_TYPE_COLORS: Record<TriggerType, {
    bg: string;
    border: string;
    text: string;
    badge: string;
}> = {
    literal: {
        bg: 'bg-violet-500/10',
        border: 'border-violet-500/30',
        text: 'text-violet-600 dark:text-violet-400',
        badge: 'bg-violet-500'
    },
    starts_with: {
        bg: 'bg-emerald-500/10',
        border: 'border-emerald-500/30',
        text: 'text-emerald-600 dark:text-emerald-400',
        badge: 'bg-emerald-500'
    },
    ends_with: {
        bg: 'bg-amber-500/10',
        border: 'border-amber-500/30',
        text: 'text-amber-600 dark:text-amber-400',
        badge: 'bg-amber-500'
    },
    contains: {
        bg: 'bg-blue-500/10',
        border: 'border-blue-500/30',
        text: 'text-blue-600 dark:text-blue-400',
        badge: 'bg-blue-500'
    },
    event: {
        bg: 'bg-pink-500/10',
        border: 'border-pink-500/30',
        text: 'text-pink-600 dark:text-pink-400',
        badge: 'bg-pink-500'
    },
};

// ============================================================================
// Utility Functions
// ============================================================================

export const getTriggerTypeLabel = (type: TriggerType): string => {
    return TRIGGER_TYPES.find((t) => t.value === type)?.label ?? type;
};
