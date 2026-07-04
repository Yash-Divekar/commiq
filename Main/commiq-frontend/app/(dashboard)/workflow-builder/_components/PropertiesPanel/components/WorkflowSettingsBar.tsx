/**
 * Workflow Settings Bar
 * =====================
 * Two-column layout with labels:
 * - Left: "Icons and Colour" + picker button
 * - Right: "Mode ?" + switch
 */

'use client';

import { memo, useState } from 'react';
import { ChevronDown, Palette, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useMetadataStore, useMetadata } from '../../../_store/metadataStore';
import type { WorkflowMode } from '../../../_lib/types';
import { WORKFLOW_ICONS, WORKFLOW_COLORS, getIconById } from './workflowSettings.constants';

// ============================================================================
// Icon/Color Picker
// ============================================================================

function IconColorPicker({ icon, color, onIconChange, onColorChange }: {
    icon: string; color: string;
    onIconChange: (id: string) => void; onColorChange: (color: string) => void;
}) {
    const [open, setOpen] = useState(false);
    const [customColor, setCustomColor] = useState('');
    const Icon = getIconById(icon);

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button variant="outline" className="h-10 w-full justify-between gap-2 border-border/50">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ backgroundColor: color }}>
                            <Icon className="w-3.5 h-3.5 text-white" />
                        </div>
                        <span className="text-sm capitalize">{icon.replace(/\d+$/, '')}</span>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56 p-0" align="start" sideOffset={4}>
                <div className="flex">
                    <div className="w-10 p-1 border-r border-border flex flex-col gap-0.5 bg-muted/20">
                        {WORKFLOW_COLORS.map((c) => (
                            <button key={c.id} onClick={() => onColorChange(c.value)}
                                className={cn('w-6 h-6 rounded transition-all hover:scale-105', color === c.value && 'ring-2 ring-offset-1 ring-foreground')}
                                style={{ backgroundColor: c.value }} />
                        ))}
                        <div className="relative">
                            <input type="color" value={customColor || color}
                                onChange={(e) => { setCustomColor(e.target.value); onColorChange(e.target.value); }}
                                className="absolute inset-0 w-6 h-6 opacity-0 cursor-pointer" />
                            <div className="w-6 h-6 rounded bg-linear-to-br from-red-500 via-green-500 to-blue-500 flex items-center justify-center">
                                <Palette className="w-3 h-3 text-white" />
                            </div>
                        </div>
                    </div>
                    <ScrollArea className="flex-1">
                        <div className="p-1 grid grid-cols-5 gap-0.5">
                            {WORKFLOW_ICONS.map((cfg) => {
                                const I = cfg.icon; const sel = icon === cfg.id;
                                return (
                                    <button key={cfg.id} onClick={() => { onIconChange(cfg.id); setOpen(false); }}
                                        className={cn('w-7 h-7 rounded flex items-center justify-center hover:bg-muted', sel && 'bg-primary/10 ring-1 ring-primary')}>
                                        <I className="w-3.5 h-3.5" style={sel ? { color } : undefined} />
                                    </button>
                                );
                            })}
                        </div>
                    </ScrollArea>
                </div>
            </PopoverContent>
        </Popover>
    );
}

// ============================================================================
// Main Component
// ============================================================================

function WorkflowSettingsBarComponent() {
    const metadata = useMetadata();
    const { setMetadata } = useMetadataStore();
    const icon = metadata.icon || 'bot';
    const color = metadata.color || '#3b82f6';
    const mode = metadata.mode || 'stateless';

    return (
        <div className="flex gap-4">
            {/* Left: Icons and Colour */}
            <div className="flex-1 space-y-1.5">
                <Label className="text-sm font-medium">Icons and Colour</Label>
                <IconColorPicker icon={icon} color={color}
                    onIconChange={(id) => setMetadata({ icon: id } as any)}
                    onColorChange={(c) => setMetadata({ color: c } as any)} />
            </div>
            {/* Right: Mode */}
            <div className="space-y-1.5">
                <div className="flex items-center gap-1">
                    <Label className="text-sm font-medium">Mode</Label>
                    <TooltipProvider delayDuration={200}>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <HelpCircle className="w-3.5 h-3.5 text-muted-foreground cursor-help" />
                            </TooltipTrigger>
                            <TooltipContent side="top" className="max-w-[200px] text-xs">
                                <p><strong>Stateless:</strong> Fast, scalable. For menus/FAQs.</p>
                                <p className="mt-1"><strong>Stateful:</strong> Session context. For forms/bookings.</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </div>
                <div className="flex items-center gap-2 h-10">
                    <span className={cn('text-xs', mode === 'stateless' ? 'text-blue-500 font-medium' : 'text-muted-foreground')}>Stateless</span>
                    <Switch checked={mode === 'stateful'}
                        onCheckedChange={(checked) => setMetadata({ mode: (checked ? 'stateful' : 'stateless') as WorkflowMode })}
                        className="data-[state=checked]:bg-purple-500 data-[state=unchecked]:bg-blue-500 h-5 w-9" />
                    <span className={cn('text-xs', mode === 'stateful' ? 'text-purple-500 font-medium' : 'text-muted-foreground')}>Stateful</span>
                </div>
            </div>
        </div>
    );
}

export const WorkflowSettingsBar = memo(WorkflowSettingsBarComponent);
