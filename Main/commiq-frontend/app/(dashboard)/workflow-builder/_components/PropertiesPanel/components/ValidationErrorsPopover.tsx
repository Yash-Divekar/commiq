/**
 * Validation Errors Popover Component
 * ====================================
 * Popover displaying node validation errors.
 */

'use client';

import { memo } from 'react';
import { AlertCircle } from 'lucide-react';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import type { NodeStatus, ValidationDetail } from '../../../_lib/types';
import { StatusBadge } from './StatusBadge';

// ============================================================================
// Props Interface
// ============================================================================

export interface ValidationErrorsPopoverProps {
    status: NodeStatus;
    errors: ValidationDetail[];
    children?: React.ReactNode;
}

// ============================================================================
// Component
// ============================================================================

function ValidationErrorsPopoverComponent({
    status,
    errors,
}: ValidationErrorsPopoverProps) {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <span>
                    <StatusBadge status={status} isClickable />
                </span>
            </PopoverTrigger>
            <PopoverContent
                align="end"
                className="w-72 p-0"
                sideOffset={8}
            >
                <div className="p-3 border-b bg-destructive/5">
                    <div className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-destructive" />
                        <span className="font-medium text-sm">
                            {errors.length} Validation Error{errors.length > 1 ? 's' : ''}
                        </span>
                    </div>
                </div>
                <div className="p-3 space-y-2 max-h-48 overflow-y-auto">
                    {errors.map((error, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs">
                            <span className="text-destructive mt-0.5">•</span>
                            <div>
                                <span className="text-muted-foreground">{error.field}: </span>
                                <span className="text-foreground">{error.message}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </PopoverContent>
        </Popover>
    );
}

export const ValidationErrorsPopover = memo(ValidationErrorsPopoverComponent);
