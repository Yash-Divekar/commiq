/**
 * Trigger Input Component
 * =======================
 * Input section for adding new workflow triggers.
 */

'use client';

import { memo, useState, useCallback } from 'react';
import { Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select';
import type { TriggerType } from '../../../../_lib/types';
import { TRIGGER_TYPES } from './workflowForm.constants';

// ============================================================================
// Props Interface
// ============================================================================

export interface TriggerInputProps {
    onAddTrigger: (type: TriggerType, value: string) => void;
}

// ============================================================================
// Component
// ============================================================================

function TriggerInputComponent({ onAddTrigger }: TriggerInputProps) {
    const [type, setType] = useState<TriggerType>('literal');
    const [value, setValue] = useState('');

    const handleAdd = useCallback(() => {
        if (!value.trim()) return;
        onAddTrigger(type, value.trim());
        setValue('');
    }, [type, value, onAddTrigger]);

    const handleKeyDown = useCallback(
        (e: React.KeyboardEvent) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleAdd();
            }
        },
        [handleAdd]
    );

    return (
        <div className="flex items-center gap-2">
            <Select value={type} onValueChange={(v) => setType(v as TriggerType)}>
                <SelectTrigger className="w-[140px] border-border">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-border">
                    {TRIGGER_TYPES.map((t) => (
                        <SelectItem key={t.value} value={t.value}>
                            {t.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <Input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Keyword..."
                className="flex-1 border-border"
            />
            <Button
                size="icon"
                variant="outline"
                onClick={handleAdd}
                disabled={!value.trim()}
                className="border-border shadow-md"
                aria-label="Add trigger"
            >
                <Plus className="w-4 h-4" />
            </Button>
        </div>
    );
}

export const TriggerInput = memo(TriggerInputComponent);
