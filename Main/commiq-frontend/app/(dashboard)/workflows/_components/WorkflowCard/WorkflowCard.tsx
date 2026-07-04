/**
 * WorkflowCard Component
 * ======================
 * Flex-grow card that fills available row space
 * Layout: Header (name/lang/buttons) | Preview | Footer (triggers/delete)
 */

'use client';

import { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { CardHeader } from './CardHeader';
import { CardPreview } from './CardPreview';
import { CardFooter } from './CardFooter';
import { calculateCardWidth, getFlexGrow, CARD_WIDTH_CONFIG } from '../../_config';
import type { WorkflowCardProps } from '../../_types/workflow-list.types';

interface ExtendedWorkflowCardProps extends WorkflowCardProps {
    isToggling?: boolean;
}

export function WorkflowCard({
    workflow,
    onEdit,
    onToggleActive,
    onDelete,
    isToggling,
}: ExtendedWorkflowCardProps) {
    const { id, name, description, status, language, triggers, _count, metadata } = workflow;
    const isActive = status === 'PUBLISHED';

    // Get depth from metadata or estimate from node count
    const treeDepth = metadata?.treeDepth ?? Math.ceil(_count.messageNodes / 3);

    // Calculate sizing
    const minWidth = useMemo(() => calculateCardWidth(treeDepth), [treeDepth]);
    const flexGrow = useMemo(() => getFlexGrow(treeDepth), [treeDepth]);

    return (
        <Card
            className={cn(
                'flex flex-col overflow-hidden p-0 h-[320px] gap-0',
                'bg-card dark:bg-zinc-900/70',
                'border border-border/40 dark:border-zinc-800/60',
                'hover:border-border dark:hover:border-zinc-700',
                'hover:shadow-lg dark:hover:shadow-black/20',
                'transition-all duration-200',
                isActive && 'ring-1 ring-emerald-500/20'
            )}
            style={{
                minWidth,
                maxWidth: CARD_WIDTH_CONFIG.maxWidth,
                flexGrow,
                flexBasis: minWidth,
            }}
        >
            <CardHeader
                name={name}
                language={language}
                description={description}
                status={status}
                onEdit={() => onEdit(id)}
                onToggleActive={() => onToggleActive(id, status)}
                isToggling={isToggling}
            />

            <CardPreview
                nodeCount={_count.messageNodes}
                actionCount={_count.actions}
                previewImageUrl={metadata?.previewImageUrl}
                treeDepth={treeDepth}
            />

            <CardFooter
                triggers={triggers}
                onDelete={() => onDelete(id)}
            />
        </Card>
    );
}
