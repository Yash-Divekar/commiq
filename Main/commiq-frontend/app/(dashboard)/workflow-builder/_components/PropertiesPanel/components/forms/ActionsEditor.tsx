/**
 * Actions Editor Component
 * ========================
 * Editor for managing interactive message actions (buttons/list items).
 * Supports drag-and-drop reordering.
 */

'use client';

import { useState, useMemo } from 'react';
import { Plus, MousePointer, AlertTriangle } from 'lucide-react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import { Button } from '@/components/ui/button';
import { ActionItem } from './ActionItem';
import type { WorkflowAction, MessageType, InteractiveSubtype } from '../../../../_lib/types';

// ============================================================================
// Sortable Item Wrapper
// ============================================================================

function SortableActionItem(props: any) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id: props.action.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div ref={setNodeRef} style={style}>
            <ActionItem
                {...props}
                dragAttributes={attributes}
                dragListeners={listeners}
            />
        </div>
    );
}

// ============================================================================
// Props Interface
// ============================================================================

export interface ActionsEditorProps {
    nodeId: string;
    nodeType: MessageType;
    subtype: InteractiveSubtype;
    actions: WorkflowAction[];
    maxActions: number;
    onAddAction: () => void;
    onUpdateAction: (id: string, updates: Partial<WorkflowAction>) => void;
    onRemoveAction: (id: string) => void;
    onReorderActions?: (actions: WorkflowAction[]) => void;
}

// ============================================================================
// Component
// ============================================================================

export function ActionsEditor({
    nodeId,
    nodeType,
    subtype,
    actions,
    maxActions,
    onAddAction,
    onUpdateAction,
    onRemoveAction,
    onReorderActions,
}: ActionsEditorProps) {
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const canAddMore = actions.length < maxActions;

    // Detect duplicate titles (Meta WhatsApp API requirement)
    const duplicateTitles = useMemo(() => {
        const titles = actions.map(a => a.title?.trim().toLowerCase()).filter(Boolean);
        const titleCounts = titles.reduce((acc, title) => {
            acc[title] = (acc[title] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        return Object.entries(titleCounts)
            .filter(([_, count]) => count > 1)
            .map(([title]) => title);
    }, [actions]);

    const hasDuplicates = duplicateTitles.length > 0;

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            const oldIndex = actions.findIndex((item) => item.id === active.id);
            const newIndex = actions.findIndex((item) => item.id === over.id);

            const newActions = arrayMove(actions, oldIndex, newIndex);
            onReorderActions?.(newActions);
        }
    }

    const handleMove = (index: number, direction: 'up' | 'down') => {
        if (direction === 'up' && index === 0) return;
        if (direction === 'down' && index === actions.length - 1) return;

        const newIndex = direction === 'up' ? index - 1 : index + 1;
        const newActions = arrayMove(actions, index, newIndex);
        onReorderActions?.(newActions);
    };

    // Only show for interactive messages
    if (nodeType !== 'interactive') {
        return (
            <div className="text-center py-8">
                <MousePointer className="w-10 h-10 mx-auto text-muted-foreground/50 mb-3" />
                <p className="text-sm text-muted-foreground">Actions are only for Interactive messages</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {/* Duplicate Title Warning */}
            {hasDuplicates && (
                <div className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                    <AlertTriangle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                    <div className="text-xs">
                        <p className="font-medium text-destructive">Duplicate button titles</p>
                        <p className="text-destructive/80">
                            Meta requires unique titles for all buttons.
                            Duplicates: <span className="font-medium">"{duplicateTitles.join('", "')}"</span>
                        </p>
                    </div>
                </div>
            )}

            {/* Header with Add Button */}
            <div className="flex items-center justify-between">
                <span className="text-sm font-medium">
                    Actions <span className="text-muted-foreground">{actions.length}/{maxActions}</span>
                </span>
                <Button
                    size="sm"
                    onClick={onAddAction}
                    disabled={!canAddMore}
                    className="h-7 gap-1 bg-green-500 hover:bg-green-600 text-white border-0"
                >
                    <Plus className="w-3.5 h-3.5" /> Add Action
                </Button>
            </div>

            {/* Actions List */}
            {actions.length === 0 ? (
                <div className="border-2 border-dashed rounded-lg p-6 text-center">
                    <p className="text-sm text-muted-foreground">No actions yet</p>
                </div>
            ) : (
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                >
                    <SortableContext
                        items={actions.map(a => a.id)}
                        strategy={verticalListSortingStrategy}
                    >
                        <div className="space-y-2">
                            {actions.map((action, index) => {
                                const isDuplicate = duplicateTitles.includes(action.title?.trim().toLowerCase() || '');
                                return (
                                    <SortableActionItem
                                        key={action.id}
                                        action={action}
                                        index={index}
                                        subtype={subtype}
                                        nodeId={nodeId}
                                        isExpanded={expandedId === action.id}
                                        isDuplicate={isDuplicate}
                                        onToggle={() => setExpandedId(expandedId === action.id ? null : action.id)}
                                        onUpdate={(updates: Partial<WorkflowAction>) => onUpdateAction(action.id, updates)}
                                        onRemove={() => onRemoveAction(action.id)}
                                        onMoveUp={index > 0 ? () => handleMove(index, 'up') : undefined}
                                        onMoveDown={index < actions.length - 1 ? () => handleMove(index, 'down') : undefined}
                                    />
                                );
                            })}
                        </div>
                    </SortableContext>
                </DndContext>
            )}
        </div>
    );
}
