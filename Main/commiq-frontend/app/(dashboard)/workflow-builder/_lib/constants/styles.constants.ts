/**
 * Style Constants
 * ===============
 * Status styles, subtype colors, and trigger styling
 */

export const SUBTYPE_COLORS = {
    reply: {
        bg: 'bg-blue-50 dark:bg-blue-950/50',
        border: 'border-blue-200 dark:border-blue-800',
        text: 'text-blue-700 dark:text-blue-300',
        icon: 'text-blue-600 dark:text-blue-400',
    },
    list: {
        bg: 'bg-purple-50 dark:bg-purple-950/50',
        border: 'border-purple-200 dark:border-purple-800',
        text: 'text-purple-700 dark:text-purple-300',
        icon: 'text-purple-600 dark:text-purple-400',
    },
    cta: {
        bg: 'bg-emerald-50 dark:bg-emerald-950/50',
        border: 'border-emerald-200 dark:border-emerald-800',
        text: 'text-emerald-700 dark:text-emerald-300',
        icon: 'text-emerald-600 dark:text-emerald-400',
    },
} as const;

export const STATUS_STYLES = {
    valid: {
        shadow: 'shadow-sm hover:shadow-md dark:shadow-black/20',
        ring: '',
    },
    invalid: {
        shadow: 'shadow-[0_0_0_2px_rgba(239,68,68,0.3)] dark:shadow-[0_0_0_2px_rgba(239,68,68,0.5)]',
        ring: 'ring-2 ring-red-500/50',
    },
    isolated: {
        shadow: 'shadow-[0_0_0_2px_rgba(245,158,11,0.3)] dark:shadow-[0_0_0_2px_rgba(245,158,11,0.5)]',
        ring: 'ring-2 ring-amber-500/50',
    },
    validating: {
        shadow: 'shadow-sm animate-pulse',
        ring: '',
    },
} as const;

export const TRIGGER_STYLES = {
    bg: 'bg-gradient-to-br from-violet-50 to-purple-100 dark:from-violet-950/50 dark:to-purple-900/30',
    border: 'border-2 border-violet-300 dark:border-violet-700',
    headerBg: 'bg-gradient-to-r from-violet-500 to-purple-600',
    icon: 'text-white',
    text: 'text-violet-700 dark:text-violet-300',
} as const;
