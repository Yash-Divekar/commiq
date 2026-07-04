/**
 * Connections Section Component
 * =============================
 * Settings with compact chips and sliders.
 * Includes keyboard shortcut for animated toggle.
 */

'use client';

import { Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { LINE_STYLES, PATH_TYPES } from '../constants';
import type { SectionProps } from '../types';
import type { EdgeLineStyle, EdgePathType } from '../../../../_store/canvasSettingsStore';

// Keyboard badge component
const Kbd = ({ children }: { children: React.ReactNode }) => (
    <kbd className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded font-mono">
        {children}
    </kbd>
);

export function ConnectionsSection({ settings }: SectionProps) {
    return (
        <div className="space-y-3">
            {/* Path Type - Compact Chips */}
            <div className="space-y-1.5">
                <Label className="text-sm">Path Type</Label>
                <div className="flex gap-1 flex-wrap">
                    {PATH_TYPES.map(({ value, label }) => (
                        <button
                            key={value}
                            onClick={() => settings.setEdgePathType(value as EdgePathType)}
                            className={cn(
                                'px-2 py-1 text-xs rounded transition-all',
                                settings.edgePathType === value
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                            )}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Line Style - Compact Chips */}
            <div className="space-y-1.5">
                <Label className="text-sm">Line Style</Label>
                <div className="flex gap-1">
                    {LINE_STYLES.map(({ value, label }) => (
                        <button
                            key={value}
                            onClick={() => settings.setEdgeLineStyle(value as EdgeLineStyle)}
                            className={cn(
                                'px-3 py-1 text-xs rounded transition-all',
                                settings.edgeLineStyle === value
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                            )}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Line Weight - Slider */}
            <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                    <Label className="text-sm">Line Weight</Label>
                    <span className="text-xs text-muted-foreground">{settings.edgeStrokeWidth}</span>
                </div>
                <Slider
                    value={[settings.edgeStrokeWidth]}
                    onValueChange={([v]) => settings.setEdgeStrokeWidth(v)}
                    min={1}
                    max={5}
                    step={1}
                    className="h-4"
                />
            </div>

            {/* Curve Radius - For smoothstep/step/bezier */}
            <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                    <Label className="text-sm">Corner Roundness</Label>
                    <span className="text-xs text-muted-foreground">Level {settings.edgeBorderRadius}</span>
                </div>
                <Slider
                    value={[settings.edgeBorderRadius]}
                    onValueChange={([v]) => settings.setEdgeBorderRadius(v)}
                    min={0}
                    max={10}
                    step={1}
                    className="h-4"
                />
            </div>

            <Separator />

            {/* Animated Toggle */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-muted-foreground" />
                    <Label className="text-sm">Animated</Label>
                    <Kbd>Ctrl+⇧+A</Kbd>
                </div>
                <Switch
                    checked={settings.edgeAnimated}
                    onCheckedChange={settings.setEdgeAnimated}
                />
            </div>
        </div>
    );
}
