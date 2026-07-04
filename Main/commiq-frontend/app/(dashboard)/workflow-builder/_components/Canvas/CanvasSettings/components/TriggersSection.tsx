/**
 * Triggers Section Component
 * ==========================
 * Settings with eye toggle, sliders, and compact chips.
 * Includes keyboard shortcut for visibility toggle.
 */

'use client';

import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { TRIGGER_STYLES, TRIGGER_PANEL_DISPLAYS } from '../constants';
import type { SectionProps } from '../types';

// Convert spacing value to level (0-10)
const getSpacingLevel = (px: number) => Math.round((px - 40) / 8);
const getSpacingPx = (level: number) => 40 + level * 8;

// Keyboard badge component
const Kbd = ({ children }: { children: React.ReactNode }) => (
    <kbd className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded font-mono">
        {children}
    </kbd>
);

export function TriggersSection({ settings }: SectionProps) {
    const spacingLevel = getSpacingLevel(settings.triggerSpacing);

    return (
        <div className="space-y-3">
            {/* Visibility Toggle */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Label className="text-sm">Show Triggers</Label>
                    <Kbd>Ctrl+T</Kbd>
                </div>
                <button
                    onClick={() => settings.setShowTriggers(!settings.showTriggers)}
                    className={cn(
                        'flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium transition-all',
                        settings.showTriggers
                            ? 'bg-primary/10 text-primary'
                            : 'bg-muted text-muted-foreground'
                    )}
                >
                    {settings.showTriggers ? (
                        <><Eye className="w-3.5 h-3.5" /> Visible</>
                    ) : (
                        <><EyeOff className="w-3.5 h-3.5" /> Hidden</>
                    )}
                </button>
            </div>

            <Separator />

            {/* Trigger Style - Compact Chips */}
            <div className="space-y-1.5">
                <Label className="text-sm">Style</Label>
                <div className="flex gap-1">
                    {TRIGGER_STYLES.map(({ value, label }) => (
                        <button
                            key={value}
                            onClick={() => settings.setTriggerStyle(value)}
                            className={cn(
                                'px-3 py-1 text-xs rounded transition-all',
                                settings.triggerStyle === value
                                    ? 'bg-violet-500 text-white'
                                    : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                            )}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Spacing - Slider */}
            <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                    <Label className="text-sm">Spacing</Label>
                    <span className="text-xs text-muted-foreground">{spacingLevel}</span>
                </div>
                <Slider
                    value={[spacingLevel]}
                    onValueChange={([v]) => settings.setTriggerSpacing(getSpacingPx(v))}
                    min={0}
                    max={10}
                    step={1}
                    className="h-4"
                />
            </div>

            <Separator />

            {/* Panel Display - Compact Chips */}
            <div className="space-y-1.5">
                <Label className="text-sm">Panel Display</Label>
                <div className="flex gap-1">
                    {TRIGGER_PANEL_DISPLAYS.map(({ value, label }) => (
                        <button
                            key={value}
                            onClick={() => settings.setTriggerPanelDisplay(value)}
                            className={cn(
                                'px-3 py-1 text-xs rounded transition-all',
                                settings.triggerPanelDisplay === value
                                    ? 'bg-emerald-500 text-white'
                                    : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                            )}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
