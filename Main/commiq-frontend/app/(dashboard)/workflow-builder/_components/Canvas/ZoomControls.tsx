/**
 * WhatsApp Workflow Builder - Zoom Controls
 * ==========================================
 * Custom zoom controls with beautiful styling.
 */

'use client';

import { useReactFlow, useStore } from '@xyflow/react';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

// ============================================================================
// Zoom Controls Component
// ============================================================================

export function ZoomControls() {
    const { zoomIn, zoomOut, fitView } = useReactFlow();
    const zoom = useStore((state) => state.transform[2]);
    const zoomPercentage = Math.round(zoom * 100);

    return (
        <div
            className={cn(
                'flex items-center gap-1 p-1',
                'bg-card/90 backdrop-blur-sm',
                'border border-border rounded-lg shadow-lg'
            )}
        >
            {/* Zoom Out */}
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => zoomOut({ duration: 200 })}
                    >
                        <ZoomOut className="h-4 w-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent side="top">Zoom Out</TooltipContent>
            </Tooltip>

            {/* Zoom Percentage */}
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 min-w-[60px] px-2 font-mono text-sm"
                        onClick={() => fitView({ duration: 300 })}
                    >
                        {zoomPercentage}%
                    </Button>
                </TooltipTrigger>
                <TooltipContent side="top">Fit to View</TooltipContent>
            </Tooltip>

            {/* Zoom In */}
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => zoomIn({ duration: 200 })}
                    >
                        <ZoomIn className="h-4 w-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent side="top">Zoom In</TooltipContent>
            </Tooltip>

            {/* Separator */}
            <div className="w-px h-5 bg-border mx-1" />

            {/* Fit View */}
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => fitView({ duration: 300, padding: 0.4 })}
                    >
                        <Maximize2 className="h-4 w-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent side="top">Fit to View</TooltipContent>
            </Tooltip>
        </div>
    );
}
