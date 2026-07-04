/**
 * WhatsApp Workflow Builder - Workflow Properties Form
 * =====================================================
 * Main workflow configuration form using modular components.
 */

'use client';

import { useCallback } from 'react';
import { Zap } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { useMetadataStore, useMetadata, useTriggers } from '../../../_store';
import { useCanvasSettingsStore } from '../../../_store/canvasSettingsStore';
import {
    TriggerChip,
    GroupedTriggers,
    WorkflowStats,
    LanguageSelector,
    TriggerInput,
} from './WorkflowForm';
import { WorkflowSettingsBar } from './WorkflowSettingsBar';
import type { TriggerType } from '../../../_lib/types';

// ============================================================================
// Component
// ============================================================================

export function WorkflowPropertiesForm() {
    const metadata = useMetadata();
    const triggers = useTriggers();
    const { setMetadata, addTrigger, removeTrigger } = useMetadataStore();
    const triggerPanelDisplay = useCanvasSettingsStore((state) => state.triggerPanelDisplay);

    const handleAddTrigger = useCallback(
        (type: TriggerType, value: string) => {
            addTrigger({ type, value });
        },
        [addTrigger]
    );

    const handleLanguageChange = useCallback(
        (language: string) => {
            setMetadata({ language });
        },
        [setMetadata]
    );

    return (
        <div className="h-full flex flex-col overflow-hidden">
            {/* Header */}
            <div className="px-4 py-3 border-b border-border shrink-0">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                    <Zap className="w-5 h-5 text-primary" />
                    Workflow Properties
                </h2>
                <p className="text-sm text-muted-foreground">
                    Configure how your workflow behaves
                </p>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* Workflow Name & Language Row */}
                <div className="flex justify-between gap-4">
                    <div className="flex-3 space-y-2">
                        <Label>Workflow Name</Label>
                        <Input
                            value={metadata.name}
                            onChange={(e) => setMetadata({ name: e.target.value })}
                            placeholder="Enter workflow name..."
                            className="border-border"
                        />
                    </div>

                    <LanguageSelector
                        value={metadata.language}
                        onChange={handleLanguageChange}
                    />
                </div>

                {/* Description */}
                <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                        value={metadata.description ?? ''}
                        onChange={(e) => setMetadata({ description: e.target.value })}
                        placeholder="Describe your workflow..."
                        rows={3}
                        className="border-border"
                    />
                </div>

                <Separator />
                {/* Workflow Icon, Color & Mode */}
                <WorkflowSettingsBar />

                <Separator />

                {/* Trigger Conditions */}
                <div className="space-y-3">
                    <Label>Trigger Conditions</Label>

                    <TriggerInput onAddTrigger={handleAddTrigger} />

                    {/* Trigger Display */}
                    {triggers.length > 0 ? (
                        triggerPanelDisplay === 'grouped' ? (
                            <GroupedTriggers triggers={triggers} onRemove={removeTrigger} />
                        ) : (
                            <div className="flex flex-wrap gap-2">
                                {triggers.map((trigger, index) => (
                                    <TriggerChip
                                        key={index}
                                        trigger={trigger}
                                        onRemove={() => removeTrigger(index)}
                                    />
                                ))}
                            </div>
                        )
                    ) : (
                        <div className="text-center py-4 text-sm text-muted-foreground border-2 border-dashed border-border rounded-lg">
                            No triggers defined
                            <p className="text-xs mt-1">Add keywords to start this workflow</p>
                        </div>
                    )}
                </div>

                {/* Stats Grid */}
                <WorkflowStats />
            </div>
        </div>
    );
}
