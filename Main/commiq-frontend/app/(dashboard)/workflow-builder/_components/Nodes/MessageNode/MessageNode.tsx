/**
 * Message Node (Refactored)
 * =========================
 * Main MessageNode using modular sub-components
 */

'use client';

import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { cn } from '@/lib/utils';
import type { FlowNodeData } from '../../../_lib/types';
import { STATUS_STYLES } from '../../../_lib/constants';
import { useCanvasSettingsStore } from '../../../_store/canvasSettingsStore';
import { CORNER_RADIUS_CLASSES, SHADOW_CLASSES } from './messageNode.constants';
import { MessageNodeHeader } from './MessageNodeHeader';
import { MessageNodeBody } from './MessageNodeBody';
import { ActionsSection } from './ActionsSection';
import { TerminalIndicator } from './TerminalIndicator';

function MessageNodeComponent({ data: rawData, selected, id }: NodeProps) {
    const data = rawData as FlowNodeData;
    const { nodeCornerRadius, nodeShadow, showNodeBorder, nodeWidth, interactiveNodeView } = useCanvasSettingsStore();

    const statusStyles = STATUS_STYLES[data.status];
    const hasErrors = data.validationErrors?.length > 0;

    return (
        <div
            className={cn(
                'relative group overflow-hidden transition-all duration-200',
                'bg-card shadow-sm border border-border/50 dark:border-transparent',
                'dark:bg-card/80 dark:backdrop-blur-sm',
                CORNER_RADIUS_CLASSES[nodeCornerRadius],
                SHADOW_CLASSES[nodeShadow],
                showNodeBorder && 'border',
                statusStyles.shadow,
                selected && 'ring-2 ring-primary ring-offset-2 ring-offset-background',
                !selected && (hasErrors || data.status === 'valid') && statusStyles.ring
            )}
            style={{ width: nodeWidth }}
        >
            <Handle
                type="target"
                position={Position.Left}
                className={cn('w-3 h-3 !bg-primary border-2 border-background', 'transition-transform group-hover:scale-110')}
            />

            <MessageNodeHeader data={data} id={id} hasErrors={hasErrors} />
            <MessageNodeBody data={data} />

            {data.type === 'interactive' ? (
                <ActionsSection data={data} nodeId={id} selected={!!selected} interactiveNodeView={interactiveNodeView} />
            ) : (
                <TerminalIndicator />
            )}

            <Handle
                type="source"
                position={Position.Right}
                className={cn('w-3 h-3 !bg-primary border-2 border-background', 'transition-transform group-hover:scale-110')}
            />

            {selected && (
                <div className="absolute inset-0 pointer-events-none rounded-xl ring-2 ring-primary/20 animate-pulse" />
            )}
        </div>
    );
}

export const MessageNode = memo(MessageNodeComponent);
