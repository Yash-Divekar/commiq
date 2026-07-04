/**
 * Nodes Section Component
 * =======================
 * Settings with compact chips and sliders.
 */

'use client';

import { Layers } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { CORNER_RADIUS, SHADOW_OPTIONS } from '../constants';
import type { SectionProps } from '../types';
import type { NodeCornerRadius, NodeShadow } from '../../../../_store/canvasSettingsStore';

// Node width: convert to 1-10 level
const getWidthLevel = (px: number) => Math.round((px - 200) / 20);
const getWidthPx = (level: number) => 200 + level * 20;

// Overlap padding: convert to 1-5 level
const getPaddingLevel = (px: number) => Math.round(px / 10);
const getPaddingPx = (level: number) => level * 10;

export function NodesSection({ settings }: SectionProps) {
    const widthLevel = getWidthLevel(settings.nodeWidth);
    const paddingLevel = getPaddingLevel(settings.nodeOverlapPadding);

    return (
        <div className="space-y-3">
            {/* Corner Radius - Compact Chips */}
            <div className="space-y-1.5">
                <Label className="text-sm">Corner Radius</Label>
                <div className="flex gap-1">
                    {CORNER_RADIUS.map(({ value, label }) => (
                        <button
                            key={value}
                            onClick={() => settings.setNodeCornerRadius(value as NodeCornerRadius)}
                            className={cn(
                                'px-2 py-1 text-xs rounded transition-all',
                                settings.nodeCornerRadius === value
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                            )}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Shadow - Compact Chips */}
            <div className="space-y-1.5">
                <Label className="text-sm">Shadow</Label>
                <div className="flex gap-1">
                    {SHADOW_OPTIONS.map(({ value, label }) => (
                        <button
                            key={value}
                            onClick={() => settings.setNodeShadow(value as NodeShadow)}
                            className={cn(
                                'px-3 py-1 text-xs rounded transition-all',
                                settings.nodeShadow === value
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                            )}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Node Width - Slider */}
            <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                    <Label className="text-sm">Width</Label>
                    <span className="text-xs text-muted-foreground">{widthLevel}</span>
                </div>
                <Slider
                    value={[widthLevel]}
                    onValueChange={([v]) => settings.setNodeWidth(getWidthPx(v))}
                    min={0}
                    max={10}
                    step={1}
                    className="h-4"
                />
            </div>

            <Separator />

            {/* Show Border */}
            <div className="flex items-center justify-between">
                <Label className="text-sm">Show Border</Label>
                <Switch
                    checked={settings.showNodeBorder}
                    onCheckedChange={settings.setShowNodeBorder}
                />
            </div>

            {/* Prevent Overlap */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-muted-foreground" />
                    <Label className="text-sm">Prevent Overlap</Label>
                </div>
                <Switch
                    checked={settings.preventNodeOverlap}
                    onCheckedChange={settings.setPreventNodeOverlap}
                />
            </div>

            {/* Overlap Padding - Shown when enabled */}
            {settings.preventNodeOverlap && (
                <div className="space-y-1.5 pl-6 border-l-2 border-muted">
                    <div className="flex items-center justify-between">
                        <Label className="text-sm text-muted-foreground">Padding</Label>
                        <span className="text-xs text-muted-foreground">{paddingLevel}</span>
                    </div>
                    <Slider
                        value={[paddingLevel]}
                        onValueChange={([v]) => settings.setNodeOverlapPadding(getPaddingPx(v))}
                        min={1}
                        max={5}
                        step={1}
                        className="h-4"
                    />
                </div>
            )}
            {/* Interactive Node View - Compact Chips */}
            <div className="space-y-1.5 pt-2 border-t mt-2">
                <Label className="text-sm">Interactive View</Label>
                <div className="flex gap-1 mt-1">
                    {[
                        { value: 'expanded', label: 'Expanded' },
                        { value: 'compact', label: 'Compact' },
                        { value: 'minimal', label: 'Minimal' },
                    ].map((mode) => (
                        <button
                            key={mode.value}
                            onClick={() => settings.setInteractiveNodeView(mode.value as any)}
                            className={cn(
                                'px-2 py-1 text-xs rounded transition-all',
                                settings.interactiveNodeView === mode.value
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                            )}
                        >
                            {mode.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
