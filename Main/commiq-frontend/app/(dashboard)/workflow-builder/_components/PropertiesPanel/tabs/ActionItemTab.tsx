/**
 * Action Item Component
 * =====================
 * Individual action item with connection management.
 */

'use client';

import { memo, useState, useEffect } from 'react';
import {
    Trash2,
    ChevronDown,
    ChevronUp,
    Link as LinkIcon,
    Unlink,
    AlertCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useSelectionStore } from '../../../_store/selectionStore';
import type { WorkflowAction, InteractiveSubtype } from '../../../_lib/types';

// ============================================================================
// Props Interface
// ============================================================================

export interface ActionItemProps {
    action: WorkflowAction;
    index: number;
    subtype: InteractiveSubtype;
    isExpanded: boolean;
    nodeId: string;
    onToggle: () => void;
    onUpdate: (updates: Partial<WorkflowAction>) => void;
    onRemove: () => void;
}

// ============================================================================
// Component
// ============================================================================

function ActionItemComponent({
    action,
    index,
    subtype,
    isExpanded,
    nodeId,
    onToggle,
    onUpdate,
    onRemove,
}: ActionItemProps) {
    const [title, setTitle] = useState(action.title);
    const [description, setDescription] = useState(action.description || '');
    const [delay, setDelay] = useState(String(action.delay_seconds || 0));

    const { startConnecting, connectingActionId } = useSelectionStore();
    const isThisConnecting = connectingActionId === action.id;
    const isConnected = !!action.to_message_id;
    const isValid = action.title.trim().length > 0;

    const ringColor = !isValid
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

    return (
        <div className={cn('rounded-lg overflow-hidden transition-all border bg-card', ringColor)}>
            <div className="flex items-center gap-2 p-2.5 bg-muted/30">
                <span className="text-sm font-medium flex-1">{actionLabel}</span>
                <span className={cn(
                    'text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1',
                    !isValid
                        ? 'bg-red-500/10 text-red-500 border border-red-500/20'
                        : isThisConnecting
                            ? 'bg-primary/10 text-primary border border-primary/20 animate-pulse'
                            : isConnected
                                ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                                : 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                )}>
                    {!isValid && <AlertCircle className="w-3 h-3" />}
                    {!isValid ? 'Invalid' : isThisConnecting ? 'Connecting' : isConnected ? 'Connected' : 'Not Linked'}
                </span>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onToggle}>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </Button>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    onClick={onRemove}
                >
                    <Trash2 className="w-3.5 h-3.5" />
                </Button>
            </div>

            {isExpanded && (
                <div className="p-3 space-y-3 border-t bg-muted/10">
                    {/* Connection Management */}
                    <div className="flex items-center gap-2 p-2.5 bg-muted/30 rounded-lg border border-border/50">
                        <span className="text-xs text-muted-foreground flex-1">
                            {isConnected
                                ? 'Connected to node'
                                : isThisConnecting
                                    ? 'Click a node on canvas...'
                                    : 'No connection'}
                        </span>
                        {isConnected ? (
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-7 text-xs text-destructive hover:text-destructive"
                                onClick={() => onUpdate({ to_message_id: undefined })}
                            >
                                <Unlink className="w-3 h-3 mr-1" />
                                Disconnect
                            </Button>
                        ) : (
                            <Button
                                variant={isThisConnecting ? "secondary" : "outline"}
                                size="sm"
                                className="h-7 text-xs"
                                onClick={() => startConnecting(action.id, nodeId)}
                            >
                                <LinkIcon className="w-3 h-3 mr-1" />
                                {isThisConnecting ? 'Connecting...' : 'Connect'}
                            </Button>
                        )}
                    </div>

                    {/* Fields */}
                    <div className="flex items-end gap-3">
                        <div className="flex-1 space-y-1.5">
                            <Label className="text-xs text-muted-foreground">Button Label</Label>
                            <Input
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                onBlur={() => onUpdate({ title })}
                                placeholder="Button text"
                                maxLength={subtype === 'list' ? 24 : 20}
                                className="h-9"
                            />
                        </div>
                        <div className="w-20 space-y-1.5">
                            <Label className="text-xs text-muted-foreground">Delay (s)</Label>
                            <Input
                                type="number"
                                value={delay}
                                onChange={(e) => setDelay(e.target.value)}
                                onBlur={() => onUpdate({ delay_seconds: parseInt(delay) || 0 })}
                                placeholder="0"
                                min={0}
                                className="h-9"
                            />
                        </div>
                    </div>

                    {subtype === 'list' && (
                        <div className="space-y-1.5">
                            <Label className="text-xs text-muted-foreground">Description</Label>
                            <Input
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                onBlur={() => onUpdate({ description })}
                                placeholder="Item description"
                                maxLength={72}
                                className="h-9"
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export const ActionItemTab = memo(ActionItemComponent);
