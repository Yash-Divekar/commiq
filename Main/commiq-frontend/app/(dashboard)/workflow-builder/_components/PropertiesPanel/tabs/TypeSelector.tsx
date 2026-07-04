/**
 * Type/Subtype Selector Component
 * ================================
 * Grid of type and subtype selectors for node properties.
 */

'use client';

import { memo } from 'react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { MessageType, InteractiveSubtype } from '../../../_lib/types';
import { MESSAGE_TYPE_OPTIONS, SUBTYPE_OPTIONS } from './nodePropertiesTab.constants';

// ============================================================================
// Props Interface
// ============================================================================

export interface TypeSelectorProps {
    type: MessageType;
    subtype: InteractiveSubtype;
    isInteractive: boolean;
    onSubtypeChange: (value: string) => void;
}

// ============================================================================
// Component
// ============================================================================

function TypeSelectorComponent({
    type,
    subtype,
    isInteractive,
    onSubtypeChange
}: TypeSelectorProps) {
    return (
        <div className="grid grid-cols-2 gap-4">
            {/* Message Type */}
            <div className="space-y-1.5">
                <Label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Type
                </Label>
                <Select value={type} disabled>
                    <SelectTrigger className="h-9">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {MESSAGE_TYPE_OPTIONS.map(opt => (
                            <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Subtype (only for interactive) */}
            <div className="space-y-1.5">
                <Label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Subtype
                </Label>
                <Select
                    value={isInteractive ? subtype : 'none'}
                    onValueChange={onSubtypeChange}
                    disabled={!isInteractive}
                >
                    <SelectTrigger className="h-9">
                        <SelectValue placeholder={isInteractive ? 'Select...' : 'N/A'} />
                    </SelectTrigger>
                    <SelectContent>
                        {!isInteractive && <SelectItem value="none">N/A</SelectItem>}
                        {SUBTYPE_OPTIONS.map(opt => (
                            <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
}

export const TypeSelector = memo(TypeSelectorComponent);
