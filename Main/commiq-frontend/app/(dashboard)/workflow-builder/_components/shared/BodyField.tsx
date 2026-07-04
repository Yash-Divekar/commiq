/**
 * Shared Components - BodyField
 * =============================
 * Reusable body text input with character counter.
 */

import { Textarea } from '@/components/ui/textarea';
import { FormField } from './FormField';

interface BodyFieldProps {
    value: string;
    onChange: (value: string) => void;
    maxLength?: number;
    label?: string;
    placeholder?: string;
    rows?: number;
    required?: boolean;
    error?: string;
}

export function BodyField({
    value,
    onChange,
    maxLength = 4096,
    label = 'Message Body',
    placeholder = 'Enter your message...',
    rows = 4,
    required = true,
    error,
}: BodyFieldProps) {
    const charCount = value?.length || 0;
    const isNearLimit = charCount > maxLength * 0.9;

    return (
        <FormField
            label={label}
            required={required}
            hint={`${charCount}/${maxLength}`}
            error={error}
        >
            <Textarea
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                rows={rows}
                maxLength={maxLength}
                className={isNearLimit ? 'border-amber-500' : undefined}
            />
        </FormField>
    );
}
