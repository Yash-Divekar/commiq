/**
 * Auto Layout Popover Component
 * ==============================
 * Popover for auto-layout settings including direction and spacing.
 */

'use client';

import { LayoutGrid, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { LAYOUT_DIRECTIONS, type LayoutDirection } from './autoLayout.constants';
import { SpacingSettings } from './SpacingSettings';

// ============================================================================
// Component Props
// ============================================================================

interface AutoLayoutPopoverProps {
    layoutDirection: LayoutDirection;
    nodeHorizontalSpacing: number;
    nodeVerticalSpacing: number;
    isLayouting: boolean;
    onApplyLayout: (direction?: LayoutDirection) => void;
    onDirectionChange: (direction: LayoutDirection) => void;
    onHorizontalSpacingChange: (value: number) => void;
    onVerticalSpacingChange: (value: number) => void;
}

// ============================================================================
// Component
// ============================================================================

export function AutoLayoutPopover({
    layoutDirection,
    nodeHorizontalSpacing,
    nodeVerticalSpacing,
    isLayouting,
    onApplyLayout,
    onDirectionChange,
    onHorizontalSpacingChange,
    onVerticalSpacingChange,
}: AutoLayoutPopoverProps) {
    return (
        <Popover>
            <div className="flex items-center">
                <Button
                    variant="outline"
                    size="sm"
                    className="h-8 gap-1.5 text-xs font-medium border border-border rounded-r-none border-r-0 hover:bg-accent"
                    onClick={() => onApplyLayout()}
                    disabled={isLayouting}
                >
                    {isLayouting ? (
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent" />
                    ) : (
                        <LayoutGrid className="w-4 h-4" />
                    )}
                    <span className="hidden sm:inline">Layout</span>
                </Button>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 px-1.5 border border-border rounded-l-none hover:bg-accent"
                        disabled={isLayouting}
                    >
                        <ChevronDown className="w-3 h-3" />
                    </Button>
                </PopoverTrigger>
            </div>
            <PopoverContent align="end" className="w-[240px] p-0 border-border">
                <div className="p-3 border-b">
                    <h4 className="text-sm font-medium">Auto Layout</h4>
                </div>
                <div className="p-3 space-y-3">
                    {/* Direction Buttons */}
                    <div className="grid grid-cols-2 gap-1">
                        {LAYOUT_DIRECTIONS.map(({ value, label, icon: DirIcon }) => (
                            <Button
                                key={value}
                                variant={layoutDirection === value ? 'secondary' : 'ghost'}
                                size="sm"
                                className="h-8 justify-start gap-1.5 text-xs"
                                onClick={() => {
                                    onDirectionChange(value);
                                    onApplyLayout(value);
                                }}
                            >
                                <DirIcon className="w-3.5 h-3.5" />
                                {label.split(' ')[0]}
                            </Button>
                        ))}
                    </div>

                    <Separator />

                    {/* Spacing Settings */}
                    <SpacingSettings
                        horizontalSpacing={nodeHorizontalSpacing}
                        verticalSpacing={nodeVerticalSpacing}
                        onHorizontalChange={onHorizontalSpacingChange}
                        onVerticalChange={onVerticalSpacingChange}
                    />

                    <Button size="sm" className="w-full" onClick={() => onApplyLayout()}>
                        Apply Layout
                    </Button>
                </div>
            </PopoverContent>
        </Popover>
    );
}

export type { LayoutDirection };
