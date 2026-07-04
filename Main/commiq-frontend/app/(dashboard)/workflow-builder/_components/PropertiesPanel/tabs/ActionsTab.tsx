/**
 * WhatsApp Workflow Builder - Actions Tab
 * ========================================
 * Actions editor and management for interactive messages.
 */

'use client';

import { memo, useState, useMemo } from 'react';
import { Plus, MousePointer, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useActionStore } from '../../../_store/actionStore';
import { ActionItemTab } from './ActionItemTab';
import type { WorkflowNode, WorkflowAction, InteractiveSubtype } from '../../../_lib/types';

// ============================================================================
// Props Interface
// ============================================================================

interface ActionsTabProps {
    node: WorkflowNode;
}

// ============================================================================
// Empty State Component
// ============================================================================

function EmptyActionsState() {
    return (
        <div className="border-2 border-dashed rounded-lg p-8 text-center">
            <MessageSquare className="w-10 h-10 mx-auto text-muted-foreground/30 mb-3" />
            <p className="text-sm font-medium text-muted-foreground">No actions yet</p>
            <p className="text-xs text-muted-foreground/70 mt-1">
                Add actions for users to interact with
            </p>
        </div>
    );
}

function NotInteractiveState() {
    return (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                <MousePointer className="w-8 h-8 text-muted-foreground/50" />
            </div>
            <h3 className="font-medium text-muted-foreground mb-1">Actions Not Available</h3>
            <p className="text-sm text-muted-foreground/70 max-w-[200px]">
                Actions are only available for Interactive message types.
            </p>
        </div>
    );
}

// ============================================================================
// Main Component
// ============================================================================

function ActionsTabComponent({ node }: ActionsTabProps) {
    const allActions = useActionStore((state) => state.actions);
    const { addAction, updateAction, removeAction: removeActionFromStore } = useActionStore();

    const actions = useMemo(
        () => allActions.filter((a) => a.from_message_id === node.id),
        [allActions, node.id]
    );

    const [expandedId, setExpandedId] = useState<string | null>(null);

    const subtype: InteractiveSubtype = node.subtype || 'reply';
    const maxActions = subtype === 'list' ? 10 : subtype === 'cta' ? 2 : 3;
    const canAddMore = actions.length < maxActions;

    const handleAddAction = () => {
        const actionType = subtype === 'list' ? 'list' : subtype === 'cta' ? 'cta_url' : 'reply';
        const newActionId = addAction(node.id, actionType);
        setExpandedId(newActionId);
    };

    const handleUpdateAction = (id: string, updates: Partial<WorkflowAction>) => {
        updateAction(id, updates);
    };

    const handleRemoveAction = (id: string) => {
        removeActionFromStore(id);
        if (expandedId === id) setExpandedId(null);
    };

    if (node.type !== 'interactive') {
        return <NotInteractiveState />;
    }

    return (
        <ScrollArea className="flex-1">
            <div className="p-4 space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                        <h3 className="text-sm font-medium">Actions</h3>
                        <p className="text-xs text-muted-foreground">
                            {actions.length}/{maxActions} actions configured
                        </p>
                    </div>
                    <Button
                        size="sm"
                        onClick={handleAddAction}
                        disabled={!canAddMore}
                        className="h-8 gap-1.5 bg-green-600 hover:bg-green-700 text-white border-0"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        Add Action
                    </Button>
                </div>

                <Separator />

                {/* Actions List */}
                {actions.length === 0 ? (
                    <EmptyActionsState />
                ) : (
                    <div className="space-y-2">
                        {actions.map((action, index) => (
                            <ActionItemTab
                                key={action.id}
                                action={action}
                                index={index}
                                subtype={subtype}
                                nodeId={node.id}
                                isExpanded={expandedId === action.id}
                                onToggle={() => setExpandedId(expandedId === action.id ? null : action.id)}
                                onUpdate={(updates) => handleUpdateAction(action.id, updates)}
                                onRemove={() => handleRemoveAction(action.id)}
                            />
                        ))}
                    </div>
                )}
            </div>
        </ScrollArea>
    );
}

export const ActionsTab = memo(ActionsTabComponent);
