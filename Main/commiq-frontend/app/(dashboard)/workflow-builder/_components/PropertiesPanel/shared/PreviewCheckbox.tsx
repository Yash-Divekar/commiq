/**
 * Preview URL Checkbox Component
 * ==============================
 * Checkbox for enabling URL preview in text messages.
 */

'use client';

import { memo } from 'react';
import { Checkbox } from '@/components/ui/checkbox';

// ============================================================================
// Props Interface
// ============================================================================

export interface PreviewCheckboxProps {
    checked: boolean;
    disabled?: boolean;
    onChange: (checked: boolean) => void;
}

// ============================================================================
// Component
// ============================================================================

function PreviewCheckboxComponent({
    checked,
    disabled = false,
    onChange,
}: PreviewCheckboxProps) {
    return (
        <div className="flex items-center gap-1.5">
            <Checkbox
                id="preview-url"
                checked={checked}
                onCheckedChange={(c) => onChange(!!c)}
                disabled={disabled}
                className="h-3.5 w-3.5"
            />
            <label
                htmlFor="preview-url"
                className="text-xs text-muted-foreground cursor-pointer select-none"
            >
                Preview URL
            </label>
        </div>
    );
}

export const PreviewCheckbox = memo(PreviewCheckboxComponent);
