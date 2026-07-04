/**
 * Shared Components - FooterField
 * ================================
 * Reusable footer text input for WhatsApp messages.
 */

import { Input } from '@/components/ui/input';
import { FormField } from './FormField';

interface FooterFieldProps {
    value: string;
    onChange: (value: string) => void;
    maxLength?: number;
    error?: string;
}

export function FooterField({
    value,
    onChange,
    maxLength = 60,
    error,
}: FooterFieldProps) {
    const charCount = value?.length || 0;

    return (
        <FormField
            label="Footer"
            hint={`${charCount}/${maxLength}`}
            error={error}
        >
            <Input
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Optional footer text"
                maxLength={maxLength}
            />
        </FormField>
    );
}
