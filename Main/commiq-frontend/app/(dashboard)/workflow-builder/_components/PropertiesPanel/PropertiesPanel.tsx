/**
 * WhatsApp Workflow Builder - Properties Panel
 * =============================================
 * Right sidebar for editing node and workflow properties.
 * Shows workflow properties when no node selected,
 * or tabbed node editor when a node is selected.
 */

'use client';

import { useState, memo, useMemo } from 'react';
import { Settings, Layers, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useSelectedNodeId, useSelectionStore } from '../../_store/selectionStore';
import { useNodeStore, useValidationErrors } from '../../_store/nodeStore';
import { useActionStore } from '../../_store/actionStore';
import type { WorkflowNode } from '../../_lib/types';
import { NodePropertiesHeader } from './components';
import { NodePropertiesTab, ActionsTab, PreviewTab } from './tabs';
import { WorkflowPropertiesForm } from './components';

// ============================================================================
// Tab Configuration
// ============================================================================

const TABS = [
    { id: 'properties', label: 'Properties', icon: Settings },
    { id: 'actions', label: 'Actions', icon: Layers },
    { id: 'preview', label: 'Preview', icon: Eye },
] as const;

// ============================================================================
// Properties Panel Component
// ============================================================================

export function PropertiesPanel() {
    const selectedNodeId = useSelectedNodeId();
    // Derive selected node from nodeStore for real-time updates
    const selectedNode = useNodeStore((state) =>
        selectedNodeId ? state.nodes.find((n) => n.id === selectedNodeId) : null
    );
    const { clearSelection } = useSelectionStore();
    const { removeNode, duplicateNode } = useNodeStore();
    const validationErrors = useValidationErrors(selectedNodeId ?? '');

    // Get actions for this node
    const allActions = useActionStore((state) => state.actions);
    const nodeActions = useMemo(
        () => allActions.filter((a) => a.from_message_id === selectedNodeId),
        [allActions, selectedNodeId]
    );

    const [activeTab, setActiveTab] = useState<string>('properties');

    const hasSelection = !!selectedNode;

    const handleDeleteNode = () => {
        if (!selectedNodeId) return;
        if (window.confirm('Delete this message node?')) {
            removeNode(selectedNodeId);
            clearSelection();
        }
    };

    const handleDuplicateNode = () => {
        if (!selectedNodeId) return;
        duplicateNode(selectedNodeId);
    };

    return (
        <div
            className={cn(
                'w-(--builder-properties-pannel-width) h-full',
                'flex flex-col',
                'bg-card border-l border-border',
                'transition-all duration-200'
            )}
        >
            {hasSelection ? (
                <>
                    {/* Node Header */}
                    <NodePropertiesHeader
                        node={selectedNode}
                        nodeActions={nodeActions}
                        validationErrors={validationErrors}
                        onDelete={handleDeleteNode}
                        onDuplicate={handleDuplicateNode}
                    />

                    {/* Tabbed Content */}
                    <Tabs
                        value={activeTab}
                        onValueChange={setActiveTab}
                        className="flex-1 flex flex-col overflow-hidden p-1.5"
                    >
                        {/* Tab Navigation */}
                        <div className="flex-shrink-0 rounded-lg px-1 py-0.5 bg-muted border-2">
                            <TabsList className="w-full h-9 bg-muted/50 p-1">
                                {TABS.map((tab) => {
                                    const Icon = tab.icon;
                                    return (
                                        <TabsTrigger
                                            key={tab.id}
                                            value={tab.id}
                                            className={cn(
                                                'flex-1 h-7 text-xs font-medium gap-1.5',
                                                'data-[state=active]:bg-background data-[state=active]:shadow-sm'
                                            )}
                                        >
                                            <Icon className="w-3.5 h-3.5" />
                                            {tab.label}
                                        </TabsTrigger>
                                    );
                                })}
                            </TabsList>
                        </div>

                        {/* Tab Content */}
                        <TabsContent
                            value="properties"
                            className="flex-1 m-0 overflow-hidden"
                        >
                            <NodePropertiesTab
                                node={selectedNode}
                                validationErrors={validationErrors}
                            />
                        </TabsContent>

                        <TabsContent
                            value="actions"
                            className="flex-1 m-0 overflow-hidden"
                        >
                            <ActionsTab node={selectedNode} />
                        </TabsContent>

                        <TabsContent
                            value="preview"
                            className="flex-1 m-0 overflow-hidden"
                        >
                            <PreviewTab node={selectedNode} />
                        </TabsContent>
                    </Tabs>
                </>
            ) : (
                <WorkflowPropertiesForm />
            )}
        </div>
    );
}
