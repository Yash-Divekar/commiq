/**
 * Canvas Section Component
 * ========================
 * Settings for canvas display with keyboard shortcuts shown.
 */

'use client';

import { Map, Grid3x3, Magnet, ZoomIn, Pin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import type { SectionProps } from '../types';
import { NODE_TYPE_CONFIGS } from '../../../../_lib/types';

// Zoom options as compact chips
const ZOOM_LEVELS = [50, 75, 100, 125, 150, 200];

// Keyboard badge component
const Kbd = ({ children }: { children: React.ReactNode }) => (
    <kbd className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded font-mono">
        {children}
    </kbd>
);

export function CanvasSection({ settings }: SectionProps) {
    return (
        <div className="space-y-3">
            {/* Minimap */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Map className="w-4 h-4 text-muted-foreground" />
                    <Label className="text-sm">Minimap</Label>
                    <Kbd>Ctrl+M</Kbd>
                </div>
                <Switch
                    checked={settings.showMinimap}
                    onCheckedChange={settings.setShowMinimap}
                />
            </div>

            {/* Show Grid */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Grid3x3 className="w-4 h-4 text-muted-foreground" />
                    <Label className="text-sm">Show Grid</Label>
                    <Kbd>Ctrl+G</Kbd>
                </div>
                <Switch
                    checked={settings.showGrid}
                    onCheckedChange={settings.setShowGrid}
                />
            </div>

            {/* Snap to Grid */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Magnet className="w-4 h-4 text-muted-foreground" />
                    <Label className="text-sm">Snap to Grid</Label>
                    <Kbd>Ctrl+⇧+S</Kbd>
                </div>
                <Switch
                    checked={settings.snapToGrid}
                    onCheckedChange={settings.setSnapToGrid}
                />
            </div>

            <Separator />

            {/* Default Zoom - Compact Chips */}
            <div className="space-y-2">
                <div className="flex items-center gap-2">
                    <ZoomIn className="w-4 h-4 text-muted-foreground" />
                    <Label className="text-sm">Default Zoom</Label>
                </div>
                <div className="flex gap-1">
                    {ZOOM_LEVELS.map((zoom) => (
                        <button
                            key={zoom}
                            onClick={() => settings.setDefaultZoom(zoom)}
                            className={cn(
                                'px-2 py-1 text-xs rounded transition-all',
                                settings.defaultZoom === zoom
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                            )}
                        >
                            {zoom}%
                        </button>
                    ))}
                </div>
            </div>


            <Separator />

            {/* Toolbar Scroll Mode */}
            <div className="space-y-2">
                <div className="flex items-center gap-2">
                    <Label className="text-sm">Toolbar Navigation</Label>
                </div>
                <div className="flex gap-1">
                    {[
                        { value: 'native', label: 'Scroll' },
                        { value: 'dropdown', label: 'Smart Menu' },
                        { value: 'buttons', label: 'Buttons' },
                    ].map((mode) => (
                        <button
                            key={mode.value}
                            onClick={() => settings.setToolbarScrollMode(mode.value as any)}
                            className={cn(
                                'px-2 py-1 text-xs rounded transition-all',
                                settings.toolbarScrollMode === mode.value
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                            )}
                        >
                            {mode.label}
                        </button>
                    ))}
                </div>

                {/* Show Scrollbar Toggle (Only allowed in Native Mode) */}
                {settings.toolbarScrollMode === 'native' && (
                    <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-2">
                            <Label className="text-xs text-muted-foreground">Show Scrollbar</Label>
                        </div>
                        <Switch
                            checked={settings.showToolbarScrollbar}
                            onCheckedChange={settings.setShowToolbarScrollbar}
                        />
                    </div>
                )}
            </div>

            <Separator />

            {/* Pinned Nodes */}
            <div className="space-y-2">
                <div className="flex items-center gap-2">
                    <Pin className="w-4 h-4 text-muted-foreground" />
                    <Label className="text-sm">Pinned Nodes</Label>
                </div>
                <div className="flex flex-wrap gap-1">
                    {NODE_TYPE_CONFIGS.map((config) => {
                        const isPinned = settings.pinnedNodeTypes.includes(config.type);
                        return (
                            <button
                                key={config.type}
                                onClick={() => settings.togglePinnedNodeType(config.type)}
                                className={cn(
                                    'px-2 py-1 text-xs rounded border transition-all',
                                    isPinned
                                        ? 'bg-primary/10 border-primary text-primary font-medium'
                                        : 'bg-background border-border text-muted-foreground hover:bg-accent'
                                )}
                            >
                                {config.label}
                            </button>
                        );
                    })}
                </div>
                <p className="text-[10px] text-muted-foreground">
                    Pinned nodes always appear first in the toolbar.
                </p>
            </div>
        </div >
    );
}
