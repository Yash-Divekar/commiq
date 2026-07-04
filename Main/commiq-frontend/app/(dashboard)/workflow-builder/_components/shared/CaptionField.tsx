/**
 * Shared Components - CaptionField
 * =================================
 * Reusable caption input for media messages.
 */

import { Textarea } from '@/components/ui/textarea';
import { FormField } from './FormField';

interface CaptionFieldProps {
    value: string;
    onChange: (value: string) => void;
    maxLength?: number;
    error?: string;
}

export function CaptionField({
    value,
    onChange,
    maxLength = 1024,
    error,
}: CaptionFieldProps) {
    const charCount = value?.length || 0;

    return (
        <FormField
            label="Caption"
            hint={`${charCount}/${maxLength}`}
            error={error}
        >
            <Textarea
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Optional caption for this media"
                rows={2}
                maxLength={maxLength}
            />
        </FormField>
    );
}
