/**
 * Formatting Toolbar Component
 * ============================
 * Toolbar for WhatsApp text formatting.
 */

'use client';

import { memo } from 'react';
import { Bold, Italic, Strikethrough, Code } from 'lucide-react';
import { ToolbarButton } from './ToolbarButton';

// ============================================================================
// Props Interface
// ============================================================================

export interface FormattingToolbarProps {
    disabled?: boolean;
    onBold: () => void;
    onItalic: () => void;
    onStrikethrough: () => void;
    onMonospace: () => void;
}

// ============================================================================
// Component
// ============================================================================

function FormattingToolbarComponent({
    disabled,
    onBold,
    onItalic,
    onStrikethrough,
    onMonospace,
}: FormattingToolbarProps) {
    return (
        <div className="flex items-center border rounded-md bg-muted/30 ml-2">
            <ToolbarButton
                icon={Bold}
                label="Bold"
                shortcut="*text*"
                disabled={disabled}
                onClick={onBold}
            />
            <ToolbarButton
                icon={Italic}
                label="Italic"
                shortcut="_text_"
                disabled={disabled}
                onClick={onItalic}
            />
            <ToolbarButton
                icon={Strikethrough}
                label="Strikethrough"
                shortcut="~text~"
                disabled={disabled}
                onClick={onStrikethrough}
            />
            <ToolbarButton
                icon={Code}
                label="Monospace"
                shortcut="```text```"
                disabled={disabled}
                onClick={onMonospace}
            />
        </div>
    );
}

export const FormattingToolbar = memo(FormattingToolbarComponent);
