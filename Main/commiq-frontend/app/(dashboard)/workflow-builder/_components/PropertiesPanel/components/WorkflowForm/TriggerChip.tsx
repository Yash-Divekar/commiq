/**
 * Trigger Chip Component
 * ======================
 * Individual trigger chip with remove functionality.
 */

'use client';

import { memo } from 'react';
import { X } from 'lucide-react';
import type { WorkflowTrigger } from '../../../../_lib/types';
import { getTriggerTypeLabel } from './workflowForm.constants';

// ============================================================================
// Props Interface
// ============================================================================

export interface TriggerChipProps {
    trigger: WorkflowTrigger;
    onRemove: () => void;
}

// ============================================================================
// Component
// ============================================================================

function TriggerChipComponent({ trigger, onRemove }: TriggerChipProps) {
    const typeLabel = getTriggerTypeLabel(trigger.type);

    return (
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-sm">
            <span className="text-xs text-muted-foreground">{typeLabel}:</span>
            <span className="font-medium text-primary">{trigger.value}</span>
            <button
                onClick={onRemove}
                className="ml-1 p-0.5 rounded-full hover:bg-primary/20 transition-colors"
                aria-label="Remove trigger"
            >
                <X className="w-3 h-3 text-primary" />
            </button>
        </div>
    );
}

export const TriggerChip = memo(TriggerChipComponent);
