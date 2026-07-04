/**
 * Undo/Redo Buttons Component
 * ============================
 * Buttons for undo/redo functionality with keyboard shortcuts.
 */

'use client';

import { Undo, Redo } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

// ============================================================================
// Component Props
// ============================================================================

interface UndoRedoButtonsProps {
    canUndo: boolean;
    canRedo: boolean;
    onUndo: () => void;
    onRedo: () => void;
}

// ============================================================================
// Component
// ============================================================================

export function UndoRedoButtons({ canUndo, canRedo, onUndo, onRedo }: UndoRedoButtonsProps) {
    return (
        <>
            {/* Undo Button */}
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 border border-border hover:bg-accent"
                        disabled={!canUndo}
                        onClick={onUndo}
                    >
                        <Undo className="w-4 h-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="text-xs">
                    Undo (Ctrl+Z)
                </TooltipContent>
            </Tooltip>

            {/* Redo Button */}
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 border border-border hover:bg-accent"
                        disabled={!canRedo}
                        onClick={onRedo}
                    >
                        <Redo className="w-4 h-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="text-xs">
                    Redo (Ctrl+Shift+Z)
                </TooltipContent>
            </Tooltip>
        </>
    );
}
