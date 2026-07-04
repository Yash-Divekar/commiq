/**
 * Action Item Component
 * =====================
 * Individual action item with connection management, expandable details.
 */

'use client';

import { useState, useEffect } from 'react';
import {
    ChevronDown,
    ChevronUp,
    Trash2,
    Unlink,
    LinkIcon,
    Menu,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useSelectionStore } from '../../../../_store/selectionStore';
import type { WorkflowAction, InteractiveSubtype } from '../../../../_lib/types';

// ============================================================================
// Props Interface
// ============================================================================

export interface ActionItemProps {
    action: WorkflowAction;
    index: number;
    subtype: InteractiveSubtype;
    isExpanded: boolean;
    isDuplicate?: boolean;
    nodeId: string;
    onToggle: () => void;
    onUpdate: (updates: Partial<WorkflowAction>) => void;
    onRemove: () => void;
    onMoveUp?: () => void;
    onMoveDown?: () => void;
    dragAttributes?: any;
    dragListeners?: any;
}

// ============================================================================
// Component
// ============================================================================

export function ActionItem({
    action,
    index,
    subtype,
    isExpanded,
    isDuplicate = false,
    nodeId,
    onToggle,
    onUpdate,
    onRemove,
    onMoveUp,
    onMoveDown,
    dragAttributes,
    dragListeners,
}: ActionItemProps) {
    const [title, setTitle] = useState(action.title);
    const [description, setDescription] = useState(action.description || '');
    const [delay, setDelay] = useState(String(action.delay_seconds || 0));

    // Click-to-connect
    const { startConnecting, connectingActionId } = useSelectionStore();
    const isThisConnecting = connectingActionId === action.id;
    const isConnected = !!action.to_message_id;
    const isValid = action.title.trim().length > 0;

    // Ring color based on state
    const ringColor = isDuplicate
        ? 'ring-2 ring-orange-500/60'
        : !isValid
            ? 'ring-2 ring-red-500/50'
            : isThisConnecting
                ? 'ring-2 ring-primary/50'
                : !isConnected
                    ? 'ring-2 ring-amber-500/40'
                    : 'ring-1 ring-emerald-500/30';

    useEffect(() => {
        setTitle(action.title);
        setDescription(action.description || '');
        setDelay(String(action.delay_seconds || 0));
    }, [action.id, action.title, action.description, action.delay_seconds]);

    const actionLabel = subtype === 'reply'
        ? `Reply ${index + 1}`
        : subtype === 'list'
            ? `Item ${index + 1}`
            : `Button ${index + 1}`;

    const handleDisconnect = () => {
        onUpdate({ to_message_id: undefined });
    };

    const handleReconnect = () => {
        startConnecting(action.id, nodeId);
    };

    return (
        <div className={cn('rounded-lg overflow-hidden transition-all', ringColor)}>
            {/* Header */}
            <div className="flex items-center gap-2 p-2.5 bg-muted/30">
                {/* Drag Handle & Reorder */}
                <div className="flex items-center -ml-2 mr-1">
                    <div
                        {...dragAttributes}
                        {...dragListeners}
                        className="cursor-grab hover:text-foreground text-foreground p-1 active:cursor-grabbing hover:bg-muted/50 rounded bg-red-500/10"
                        title="Drag to reorder"
                    >
                        <Menu className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col -space-y-1">
                        <button
                            onClick={(e) => { e.stopPropagation(); onMoveUp?.(); }}
                            disabled={!onMoveUp}
                            className={cn("p-0.5 hover:text-foreground text-muted-foreground/50 disabled:opacity-20 transition-colors", !onMoveUp && "cursor-default")}
                            title="Move Up"
                        >
                            <ChevronUp className="w-3 h-3" />
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); onMoveDown?.(); }}
                            disabled={!onMoveDown}
                            className={cn("p-0.5 hover:text-foreground text-muted-foreground/50 disabled:opacity-20 transition-colors", !onMoveDown && "cursor-default")}
                            title="Move Down"
                        >
                            <ChevronDown className="w-3 h-3" />
                        </button>
                    </div>
                </div>
                <span className="text-sm font-medium flex-1">{actionLabel}</span>
                <span className={cn(
                    'text-xs px-2 py-0.5 rounded-full font-medium',
                    !isValid
                        ? 'bg-red-500/10 text-red-500 border border-red-500/20'
                        : isThisConnecting
                            ? 'bg-primary/10 text-primary border border-primary/20 animate-pulse'
                            : isConnected
                                ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                                : 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                )}>
                    {!isValid ? 'Invalid' : isThisConnecting ? 'Connecting' : isConnected ? 'Connected' : 'Not Linked'}
                </span>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onToggle}>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </Button>
                <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive hover:text-destructive" onClick={onRemove}>
                    <Trash2 className="w-3.5 h-3.5" />
                </Button>
            </div>

            {/* Expanded Content */}
            {isExpanded && (
                <div className="p-2.5 space-y-2 border-t">
                    {/* Connection Management */}
                    <div className="flex items-center gap-2 p-2 bg-muted/20 rounded-md">
                        <span className="text-xs text-muted-foreground flex-1">
                            {isConnected
                                ? 'Connected to node'
                                : isThisConnecting
                                    ? 'Click a node on canvas...'
                                    : 'No connection'}
                        </span>
                        {isConnected ? (
                            <>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-6 text-xs"
                                    onClick={handleReconnect}
                                >
                                    <LinkIcon className="w-3 h-3 mr-1" />
                                    Change
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-6 text-xs text-destructive hover:text-destructive"
                                    onClick={handleDisconnect}
                                >
                                    <Unlink className="w-3 h-3 mr-1" />
                                    Disconnect
                                </Button>
                            </>
                        ) : (
                            <Button
                                variant={isThisConnecting ? 'secondary' : 'outline'}
                                size="sm"
                                className="h-6 text-xs"
                                onClick={handleReconnect}
                            >
                                <LinkIcon className="w-3 h-3 mr-1" />
                                {isThisConnecting ? 'Connecting...' : 'Connect'}
                            </Button>
                        )}
                    </div>

                    {/* Button Label and Delay */}
                    <div className="flex items-end gap-2">
                        <div className="flex-1 space-y-1">
                            <Label className="text-xs">Button Label</Label>
                            <Input
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                onBlur={() => onUpdate({ title })}
                                placeholder="Button text"
                                maxLength={subtype === 'list' ? 24 : 20}
                                className="h-8"
                            />
                        </div>
                        <div className="w-20 space-y-1">
                            <Label className="text-xs">Delay (s)</Label>
                            <Input
                                type="number"
                                value={delay}
                                onChange={(e) => setDelay(e.target.value)}
                                onBlur={() => onUpdate({ delay_seconds: parseInt(delay) || 0 })}
                                placeholder="0"
                                min={0}
                                className="h-8"
                            />
                        </div>
                    </div>

                    {/* Description (for list items) */}
                    {subtype === 'list' && (
                        <div className="space-y-1">
                            <Label className="text-xs">Description</Label>
                            <Input
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                onBlur={() => onUpdate({ description })}
                                placeholder="Item description"
                                maxLength={72}
                                className="h-8"
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
