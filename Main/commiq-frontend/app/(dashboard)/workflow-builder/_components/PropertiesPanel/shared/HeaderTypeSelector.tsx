/**
 * Header Type Selector Component
 * ==============================
 * Selector for message header types.
 */

'use client';

import { memo } from 'react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { HeaderType } from '../../../_lib/types';

// ============================================================================
// Props Interface
// ============================================================================

export interface HeaderTypeSelectorProps {
    value: HeaderType | 'none';
    disabled?: boolean;
    onChange: (type: string) => void;
}

// ============================================================================
// Component
// ============================================================================

function HeaderTypeSelectorComponent({
    value,
    disabled = false,
    onChange,
}: HeaderTypeSelectorProps) {
    return (
        <div className="flex items-center justify-between">
            <Label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Header
            </Label>

            <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Type</span>
                <Select value={value} onValueChange={onChange} disabled={disabled}>
                    <SelectTrigger className="h-7 w-24 text-xs">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="text">Text</SelectItem>
                        <SelectItem value="image">Image</SelectItem>
                        <SelectItem value="video">Video</SelectItem>
                        <SelectItem value="document">Document</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
}

export const HeaderTypeSelector = memo(HeaderTypeSelectorComponent);
