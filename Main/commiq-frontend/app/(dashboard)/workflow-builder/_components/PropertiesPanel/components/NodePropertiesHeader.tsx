/**
 * WhatsApp Workflow Builder - Node Properties Header
 * ===================================================
 * Header component for node properties panel.
 */

'use client';

import { memo } from 'react';
import { Trash2, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import type { WorkflowNode, WorkflowAction, ValidationDetail } from '../../../_lib/types';
import {
    MESSAGE_TYPE_ICONS,
    MESSAGE_TYPE_LABELS,
    MESSAGE_TYPE_COLORS,
} from '../../../_lib/messageTypeConstants';
import { StatusBadge } from './StatusBadge';
import { ValidationErrorsPopover } from './ValidationErrorsPopover';

// ============================================================================
// Props Interface
// ============================================================================

interface NodePropertiesHeaderProps {
    node: WorkflowNode;
    nodeActions: WorkflowAction[];
    validationErrors: ValidationDetail[];
    onDelete: () => void;
    onDuplicate?: () => void;
    onClose?: () => void;
}

// ============================================================================
// Component
// ============================================================================

function NodePropertiesHeaderComponent({
    node,
    nodeActions = [],
    validationErrors,
    onDelete,
    onDuplicate,
}: NodePropertiesHeaderProps) {
    const Icon = MESSAGE_TYPE_ICONS[node.type];
    const colors = MESSAGE_TYPE_COLORS[node.type];
    const typeLabel = MESSAGE_TYPE_LABELS[node.type];

    const invalidActions = nodeActions.filter(a => !a.title?.trim());
    const hasActionErrors = invalidActions.length > 0;
    const hasNodeErrors = validationErrors.length > 0;
    const hasErrors = hasNodeErrors || hasActionErrors;

    const status = hasActionErrors ? 'invalid' : (node.status || 'validating');

    return (
        <div className="shrink-0 border-b border-border bg-card/50">
            <div className="flex items-center gap-1.5 p-2">
                {/* Type Icon */}
                <div className={cn(
                    'flex items-center justify-center p-1.5 rounded-lg border',
                    colors.bg,
                    colors.border
                )}>
                    <Icon className={cn('w-5 h-5', colors.text)} />
                </div>

                {/* Node Info */}
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm truncate">{typeLabel}</h3>
                    <p className="text-xs text-muted-foreground font-mono truncate mt-0.5">
                        ID: {node.id.slice(0, 12)}...
                    </p>
                </div>

                {/* Status Badge / Errors Popover */}
                {hasErrors ? (
                    <ValidationErrorsPopover status={status} errors={validationErrors} />
                ) : (
                    <StatusBadge status={status} />
                )}

                {/* Action Buttons */}
                <div className="flex items-center gap-1">
                    {onDuplicate && (
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 shrink-0 text-muted-foreground hover:text-primary hover:bg-primary/10"
                            onClick={onDuplicate}
                            title="Duplicate Node"
                        >
                            <Copy className="w-4 h-4" />
                        </Button>
                    )}

                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                        onClick={onDelete}
                        title="Delete Node"
                    >
                        <Trash2 className="w-4 h-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
}

export const NodePropertiesHeader = memo(NodePropertiesHeaderComponent);
