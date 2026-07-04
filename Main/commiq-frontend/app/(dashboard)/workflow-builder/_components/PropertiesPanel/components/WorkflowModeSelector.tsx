/**
 * Workflow Mode Selector
 * ======================
 * Toggle component for selecting workflow execution mode.
 * - Stateless: Each message is independent, button ID = action ID routing
 * - Stateful: Maintains conversation session, tracks progress through nodes
 */

'use client';

import { memo } from 'react';
import { Zap, Brain, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import { useMetadataStore, useWorkflowMode } from '../../../_store/metadataStore';
import type { WorkflowMode } from '../../../_lib/types';

// ============================================================================
// Mode Configuration
// ============================================================================

interface ModeConfig {
    value: WorkflowMode;
    label: string;
    description: string;
    icon: typeof Zap;
    colorClass: string;
    bgClass: string;
    borderClass: string;
    selectedBg: string;
}

const MODE_CONFIGS: ModeConfig[] = [
    {
        value: 'stateless',
        label: 'Stateless',
        description: 'Each message is independent. Best for simple menus, FAQs, and quick responses.',
        icon: Zap,
        colorClass: 'text-blue-500 dark:text-blue-400',
        bgClass: 'bg-blue-500/10 dark:bg-blue-500/20',
        borderClass: 'border-blue-500 dark:border-blue-400',
        selectedBg: 'bg-blue-50 dark:bg-blue-950/50',
    },
    {
        value: 'stateful',
        label: 'Stateful',
        description: 'Maintains conversation context. Best for multi-step forms, bookings, and complex flows.',
        icon: Brain,
        colorClass: 'text-purple-500 dark:text-purple-400',
        bgClass: 'bg-purple-500/10 dark:bg-purple-500/20',
        borderClass: 'border-purple-500 dark:border-purple-400',
        selectedBg: 'bg-purple-50 dark:bg-purple-950/50',
    },
];

// ============================================================================
// Component
// ============================================================================

function WorkflowModeSelectorComponent() {
    const currentMode = useWorkflowMode();
    const setMode = useMetadataStore((state) => state.setMode);

    const handleModeChange = (mode: WorkflowMode) => {
        setMode(mode);
    };

    return (
        <div className="space-y-3">
            {/* Header */}
            <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Execution Mode</Label>
                <TooltipProvider delayDuration={300}>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent side="left" className="max-w-[300px]">
                            <p className="font-medium mb-1">Workflow Execution Mode</p>
                            <p className="text-xs text-muted-foreground">
                                <strong>Stateless:</strong> No session storage. Button IDs route directly to actions.
                                Faster and more scalable.
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                                <strong>Stateful:</strong> Maintains session across messages. Required for multi-step
                                data collection and complex conversational flows.
                            </p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </div>

            {/* Mode Selection Cards */}
            <div className="grid grid-cols-2 gap-3">
                {MODE_CONFIGS.map((config) => {
                    const Icon = config.icon;
                    const isSelected = currentMode === config.value;

                    return (
                        <button
                            key={config.value}
                            type="button"
                            onClick={() => handleModeChange(config.value)}
                            className={cn(
                                'flex flex-col items-center gap-2 p-3 rounded-lg cursor-pointer',
                                'border-2 transition-all duration-200',
                                'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary',
                                isSelected
                                    ? cn(config.borderClass, config.selectedBg)
                                    : 'border-border hover:border-muted-foreground/50 hover:bg-muted/30'
                            )}
                        >
                            <Icon
                                className={cn(
                                    'w-6 h-6 transition-colors',
                                    isSelected ? config.colorClass : 'text-muted-foreground'
                                )}
                            />
                            <span
                                className={cn(
                                    'text-sm font-medium transition-colors',
                                    isSelected ? 'text-foreground' : 'text-muted-foreground'
                                )}
                            >
                                {config.label}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Description */}
            <p className="text-xs text-muted-foreground">
                {MODE_CONFIGS.find((c) => c.value === currentMode)?.description}
            </p>
        </div>
    );
}

// ============================================================================
// Export
// ============================================================================

export const WorkflowModeSelector = memo(WorkflowModeSelectorComponent);
