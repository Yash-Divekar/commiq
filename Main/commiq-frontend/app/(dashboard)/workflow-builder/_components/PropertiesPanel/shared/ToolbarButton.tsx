/**
 * Formatting Toolbar Button Component
 * ====================================
 * Button for text formatting in body editor.
 */

'use client';

import { memo } from 'react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { LucideIcon } from 'lucide-react';

// ============================================================================
// Props Interface
// ============================================================================

export interface ToolbarButtonProps {
    icon: LucideIcon;
    label: string;
    shortcut: string;
    disabled?: boolean;
    onClick: () => void;
}

// ============================================================================
// Component
// ============================================================================

function ToolbarButtonComponent({
    icon: Icon,
    label,
    shortcut,
    disabled,
    onClick
}: ToolbarButtonProps) {
    return (
        <TooltipProvider delayDuration={300}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground hover:text-foreground"
                        disabled={disabled}
                        onClick={onClick}
                        type="button"
                    >
                        <Icon className="h-3.5 w-3.5" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="text-xs">
                    <span>{label}</span>
                    <span className="ml-2 text-muted-foreground">{shortcut}</span>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}

export const ToolbarButton = memo(ToolbarButtonComponent);
