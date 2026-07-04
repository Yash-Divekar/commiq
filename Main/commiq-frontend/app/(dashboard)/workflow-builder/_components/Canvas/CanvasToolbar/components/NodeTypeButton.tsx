/**
 * Node Type Button Component
 * ==========================
 * Individual button for adding a node type.
 */

'use client';

import { memo } from 'react';
import { Pin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import type { NodeTypeButtonConfig } from './nodeTypeButtons.constants';
import type { MessageType } from '../../../../_lib/types';

// ============================================================================
// Props Interface
// ============================================================================

export interface NodeTypeButtonProps {
    config: NodeTypeButtonConfig;
    isPinned: boolean;
    onAddNode: (type: MessageType) => void;
    onTogglePin: (type: MessageType) => void;
}

// ============================================================================
// Component
// ============================================================================

function NodeTypeButtonComponent({
    config,
    isPinned,
    onAddNode,
    onTogglePin,
}: NodeTypeButtonProps) {
    const Icon = config.icon;

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <div className="relative group">
                    <Button
                        variant="outline"
                        size="sm"
                        data-node-type={config.type}
                        className={cn(
                            'h-8 gap-1.5 text-xs font-medium shrink-0',
                            'bg-background border',
                            'border-border hover:bg-accent',
                            config.borderColor,
                            config.disabled && 'opacity-60 cursor-not-allowed hover:bg-background border-dashed'
                        )}
                        onClick={() => !config.disabled && onAddNode(config.type)}
                        disabled={config.disabled}
                        onContextMenu={(e) => {
                            e.preventDefault();
                            onTogglePin(config.type);
                        }}
                    >
                        <Icon className={cn('w-4 h-4', config.color, config.disabled && 'opacity-50 grayscale')} />
                        <span className={cn('hidden lg:inline', config.disabled && 'opacity-50')}>
                            {config.label}
                        </span>
                        {isPinned && <Pin className="w-3 h-3 ml-1 text-muted-foreground rotate-45" />}
                    </Button>
                </div>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="text-xs">
                Add {config.label} (Right-click to {isPinned ? 'unpin' : 'pin'})
            </TooltipContent>
        </Tooltip>
    );
}

export const NodeTypeButton = memo(NodeTypeButtonComponent);
