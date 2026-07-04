/**
 * Workflow Link Button Component
 * ================================
 * Special button for adding Workflow Link nodes to the canvas.
 * Styled distinctly from message node buttons with teal accent.
 */

'use client';

import { Link2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

// ============================================================================
// Props
// ============================================================================

interface WorkflowLinkButtonProps {
    onAddNode: () => void;
    className?: string;
}

// ============================================================================
// Component
// ============================================================================

export function WorkflowLinkButton({ onAddNode, className }: WorkflowLinkButtonProps) {
    return (
        <TooltipProvider delayDuration={300}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={onAddNode}
                        className={cn(
                            'h-8 px-3 gap-2 shrink-0',
                            // Distinct teal styling
                            'border-teal-500/50 dark:border-teal-600/50',
                            'bg-teal-50/50 dark:bg-teal-950/30',
                            'hover:bg-teal-100 dark:hover:bg-teal-900/50',
                            'hover:border-teal-500 dark:hover:border-teal-400',
                            'text-teal-700 dark:text-teal-300',
                            'transition-all duration-200',
                            className
                        )}
                    >
                        <Link2 className="w-4 h-4" />
                        <span className="text-xs font-medium">Link Workflow</span>
                    </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="max-w-[200px]">
                    <p className="font-medium">Link to Workflow</p>
                    <p className="text-xs text-muted-foreground mt-1">
                        Connect to another workflow for modular design
                    </p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}
