/**
 * WhatsApp Workflow Builder - Body Section
 * =========================================
 * Body editor with formatting toolbar and variable management.
 */

'use client';

import { memo, useState, useCallback } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FormattingToolbar } from './FormattingToolbar';
import { VariableItem, type Variable } from './VariableItem';

// ============================================================================
// Props Interface
// ============================================================================

interface BodySectionProps {
    value: string;
    variables?: Variable[];
    disabled?: boolean;
    showVariables?: boolean;
    onChange: (value: string) => void;
    onBlur: () => void;
    onAddVariable?: () => void;
    onUpdateVariable?: (id: string, updates: Partial<Variable>) => void;
    onRemoveVariable?: (id: string) => void;
}

// ============================================================================
// Component
// ============================================================================

function BodySectionComponent({
    value,
    variables = [],
    disabled = false,
    showVariables = true,
    onChange,
    onBlur,
    onAddVariable,
    onUpdateVariable,
    onRemoveVariable,
}: BodySectionProps) {
    const [textareaRef, setTextareaRef] = useState<HTMLTextAreaElement | null>(null);

    // Insert formatting at cursor position
    const insertFormatting = useCallback((prefix: string, suffix: string = prefix) => {
        if (!textareaRef) return;

        const start = textareaRef.selectionStart;
        const end = textareaRef.selectionEnd;
        const selectedText = value.substring(start, end);

        const newText = value.substring(0, start) + prefix + selectedText + suffix + value.substring(end);
        onChange(newText);

        setTimeout(() => {
            textareaRef.focus();
            const newCursorPos = start + prefix.length + selectedText.length + suffix.length;
            textareaRef.setSelectionRange(newCursorPos, newCursorPos);
        }, 0);
    }, [value, onChange, textareaRef]);

    return (
        <div className="space-y-3">
            {/* Row 1: Label + Toolbar + Add Variable */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        Body
                    </Label>
                    <FormattingToolbar
                        disabled={disabled}
                        onBold={() => insertFormatting('*')}
                        onItalic={() => insertFormatting('_')}
                        onStrikethrough={() => insertFormatting('~')}
                        onMonospace={() => insertFormatting('```')}
                    />
                </div>

                {showVariables && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-7 text-xs gap-1"
                        onClick={onAddVariable}
                        disabled={disabled}
                        type="button"
                    >
                        <Plus className="w-3 h-3" />
                        Variable
                    </Button>
                )}
            </div>

            {/* Row 2: Body Textarea */}
            <div className="relative">
                <Textarea
                    ref={setTextareaRef}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onBlur={onBlur}
                    placeholder="Enter your message body..."
                    disabled={disabled}
                    className="min-h-[120px] resize-none text-sm pr-14"
                    maxLength={1024}
                />
                <div className="absolute bottom-2 right-2">
                    <span className={cn(
                        'text-xs px-1.5 py-0.5 rounded bg-muted/80',
                        value.length > 900 ? 'text-amber-600' : 'text-muted-foreground'
                    )}>
                        {value.length}/1024
                    </span>
                </div>
            </div>

            {/* Row 3: Variables List */}
            {showVariables && variables.length > 0 && (
                <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Variables</Label>
                    <div className="space-y-1.5">
                        {variables.map((variable) => (
                            <VariableItem
                                key={variable.id}
                                variable={variable}
                                disabled={disabled}
                                onUpdate={(updates) => onUpdateVariable?.(variable.id, updates)}
                                onRemove={() => onRemoveVariable?.(variable.id)}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export const BodySection = memo(BodySectionComponent);
