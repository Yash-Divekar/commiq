/**
 * Layout Section Component
 * ========================
 * Settings with compact direction chips and sliders for spacing.
 */

'use client';

import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { LAYOUT_DIRECTIONS, getSpacingLevel, getSpacingValue } from '../constants';
import type { SectionProps } from '../types';

export function LayoutSection({ settings }: SectionProps) {
    const hLevel = getSpacingLevel(settings.nodeHorizontalSpacing, 'horizontal');
    const vLevel = getSpacingLevel(settings.nodeVerticalSpacing, 'vertical');

    return (
        <div className="space-y-3">
            {/* Direction - Compact Chips with Icons */}
            <div className="space-y-1.5">
                <Label className="text-sm">Direction</Label>
                <div className="grid grid-cols-2 gap-1">
                    {LAYOUT_DIRECTIONS.map(({ value, label, icon: DirIcon }) => (
                        <button
                            key={value}
                            onClick={() => settings.setLayoutDirection(value)}
                            className={cn(
                                'flex items-center gap-1 px-2 py-1 text-sm rounded transition-all',
                                settings.layoutDirection === value
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                            )}
                        >
                            <DirIcon className="w-3 h-3" />
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            <Separator />

            {/* Horizontal Spacing - Slider */}
            <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                    <Label className="text-sm">Horizontal Spacing</Label>
                    <span className="text-xs text-muted-foreground">{hLevel}</span>
                </div>
                <Slider
                    value={[hLevel]}
                    onValueChange={([v]) => settings.setNodeHorizontalSpacing(getSpacingValue(v, 'horizontal'))}
                    min={1}
                    max={10}
                    step={1}
                    className="h-4"
                />
            </div>

            {/* Vertical Spacing - Slider */}
            <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                    <Label className="text-sm">Vertical Spacing</Label>
                    <span className="text-xs text-muted-foreground">{vLevel}</span>
                </div>
                <Slider
                    value={[vLevel]}
                    onValueChange={([v]) => settings.setNodeVerticalSpacing(getSpacingValue(v, 'vertical'))}
                    min={1}
                    max={10}
                    step={1}
                    className="h-4"
                />
            </div>
        </div>
    );
}
