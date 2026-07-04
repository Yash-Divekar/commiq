/**
 * Node Type Dropdown Component
 * ============================
 * Dropdown menu for overflow node type buttons.
 */

'use client';

import { memo } from 'react';
import { MoreHorizontal, Pin, PinOff } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import type { NodeTypeButtonConfig } from './nodeTypeButtons.constants';
import type { MessageType } from '../../../../_lib/types';

// ============================================================================
// Props Interface
// ============================================================================

export interface NodeTypeDropdownProps {
    buttons: NodeTypeButtonConfig[];
    pinnedTypes: MessageType[];
    onAddNode: (type: MessageType) => void;
    onTogglePin: (type: MessageType) => void;
}

// ============================================================================
// Component
// ============================================================================

function NodeTypeDropdownComponent({
    buttons,
    pinnedTypes,
    onAddNode,
    onTogglePin,
}: NodeTypeDropdownProps) {
    if (buttons.length === 0) return null;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 px-2 shrink-0 gap-1 text-muted-foreground"
                >
                    <MoreHorizontal className="w-4 h-4" />
                    <span className="text-xs">{buttons.length}</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>More Nodes</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
                    {buttons.map((btn) => {
                        const Icon = btn.icon;
                        const isPinned = pinnedTypes.includes(btn.type);
                        return (
                            <div key={btn.type} className="flex items-center justify-between group px-1">
                                <DropdownMenuItem
                                    onClick={() => !btn.disabled && onAddNode(btn.type)}
                                    className={cn(
                                        "flex-1 gap-2 cursor-pointer",
                                        btn.disabled && "cursor-not-allowed opacity-50"
                                    )}
                                    disabled={btn.disabled}
                                >
                                    <Icon className={cn('w-4 h-4', btn.color, btn.disabled && 'grayscale')} />
                                    <span>{btn.label}</span>
                                </DropdownMenuItem>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onTogglePin(btn.type);
                                    }}
                                >
                                    {isPinned ? (
                                        <PinOff className="w-3 h-3 text-muted-foreground" />
                                    ) : (
                                        <Pin className="w-3 h-3 text-muted-foreground" />
                                    )}
                                </Button>
                            </div>
                        );
                    })}
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

export const NodeTypeDropdown = memo(NodeTypeDropdownComponent);
