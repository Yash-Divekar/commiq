/**
 * Node Properties Header - Constants
 * ===================================
 * Status configuration for node validation states.
 */

import { CheckCircle2, AlertCircle, Unplug, Loader2 } from 'lucide-react';
import type { NodeStatus } from '../../../_lib/types';

// ============================================================================
// Status Configuration
// ============================================================================

export interface StatusConfigItem {
    icon: typeof CheckCircle2;
    label: string;
    variant: 'default' | 'destructive' | 'secondary' | 'outline';
    className?: string;
}

export const STATUS_CONFIG: Record<NodeStatus, StatusConfigItem> = {
    valid: {
        icon: CheckCircle2,
        label: 'Valid',
        variant: 'outline',
        className: 'bg-green-500/10 text-green-700 border-green-500/30 hover:bg-green-500/20'
    },
    invalid: {
        icon: AlertCircle,
        label: 'Invalid',
        variant: 'destructive'
    },
    isolated: {
        icon: Unplug,
        label: 'Isolated',
        variant: 'secondary'
    },
    validating: {
        icon: Loader2,
        label: 'Validating',
        variant: 'outline'
    },
};
