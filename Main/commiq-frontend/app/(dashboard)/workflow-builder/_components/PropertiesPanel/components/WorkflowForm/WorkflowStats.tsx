/**
 * Workflow Stats Component
 * ========================
 * Statistics grid showing workflow metrics.
 */

'use client';

import { memo, useMemo } from 'react';
import {
    MessageSquare,
    Zap,
    AlertTriangle,
    LinkIcon,
    GitBranch,
    Timer,
} from 'lucide-react';
import { Label } from '@/components/ui/label';
import { useNodeStore, useActionStore } from '../../../../_store';
import { useTriggers } from '../../../../_store';
import { StatCard } from './StatCard';

// ============================================================================
// Component
// ============================================================================

function WorkflowStatsComponent() {
    const nodes = useNodeStore((state) => state.nodes);
    const actions = useActionStore((state) => state.actions);
    const validationErrors = useNodeStore((state) => state.validationErrors);
    const triggers = useTriggers();

    // Calculate stats
    const stats = useMemo(() => {
        const errorCount = Object.values(validationErrors).flat().length;
        const unlinkedCount = nodes.filter((n) => {
            const hasIncoming = actions.some((a) => a.to_message_id === n.id);
            const hasOutgoing = actions.some((a) => a.from_message_id === n.id);
            return !hasIncoming && !hasOutgoing;
        }).length;

        return {
            messages: nodes.length,
            actions: actions.length,
            errors: errorCount,
            unlinked: unlinkedCount,
            branches: actions.filter((a) => a.to_message_id).length,
            triggers: triggers.length,
        };
    }, [nodes, actions, validationErrors, triggers]);

    return (
        <div className="space-y-2">
            <Label>Workflow Statistics</Label>
            <div className="grid grid-cols-2 gap-2">
                <StatCard
                    icon={MessageSquare}
                    label="Messages"
                    value={stats.messages}
                    color="text-blue-500"
                />
                <StatCard
                    icon={Zap}
                    label="Actions"
                    value={stats.actions}
                    color="text-emerald-500"
                />
                <StatCard
                    icon={AlertTriangle}
                    label="Errors"
                    value={stats.errors}
                    color="text-destructive"
                />
                <StatCard
                    icon={LinkIcon}
                    label="Unlinked"
                    value={stats.unlinked}
                    color="text-amber-500"
                />
                <StatCard
                    icon={GitBranch}
                    label="Branches"
                    value={stats.branches}
                    color="text-purple-500"
                />
                <StatCard
                    icon={Timer}
                    label="Triggers"
                    value={stats.triggers}
                    color="text-cyan-500"
                />
            </div>
        </div>
    );
}

export const WorkflowStats = memo(WorkflowStatsComponent);
