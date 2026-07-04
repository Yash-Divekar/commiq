/**
 * Variable Item Component
 * =======================
 * Individual variable item with edit and remove functionality.
 */

'use client';

import { memo } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

// ============================================================================
// Types
// ============================================================================

export interface Variable {
    id: string;
    name: string;
    placeholder: string;
}

// ============================================================================
// Props Interface
// ============================================================================

export interface VariableItemProps {
    variable: Variable;
    disabled?: boolean;
    onUpdate: (updates: Partial<Variable>) => void;
    onRemove: () => void;
}

// ============================================================================
// Component
// ============================================================================

function VariableItemComponent({
    variable,
    disabled,
    onUpdate,
    onRemove
}: VariableItemProps) {
    return (
        <div className="flex items-center gap-2 p-2 rounded-md bg-muted/30 border border-border/50">
            <code className="text-xs font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded shrink-0">
                {`{{${variable.name}}}`}
            </code>
            <Separator orientation="vertical" className="h-4" />
            <Input
                value={variable.placeholder}
                onChange={(e) => onUpdate({ placeholder: e.target.value })}
                placeholder="Placeholder value"
                disabled={disabled}
                className="h-7 text-xs flex-1"
            />
            <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-muted-foreground hover:text-destructive shrink-0"
                onClick={onRemove}
                disabled={disabled}
                type="button"
            >
                <X className="w-3.5 h-3.5" />
            </Button>
        </div>
    );
}

export const VariableItem = memo(VariableItemComponent);
