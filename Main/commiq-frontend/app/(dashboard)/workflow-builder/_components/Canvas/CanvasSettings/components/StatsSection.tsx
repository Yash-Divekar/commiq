/**
 * Stats Section Component
 * =======================
 * Settings for workflow statistics visibility.
 * Simple toggle list.
 */

'use client';

import {
    MessageSquare,
    Zap,
    AlertTriangle,
    LinkIcon,
    GitBranch,
    Timer
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import type { SectionProps } from '../types';

// Stats items configuration
const STATS_ITEMS = [
    { key: 'showMessagesCount', setter: 'setShowMessagesCount', icon: MessageSquare, label: 'Messages', color: 'text-blue-500' },
    { key: 'showActionsCount', setter: 'setShowActionsCount', icon: Zap, label: 'Actions', color: 'text-emerald-500' },
    { key: 'showErrorsCount', setter: 'setShowErrorsCount', icon: AlertTriangle, label: 'Errors', color: 'text-destructive' },
    { key: 'showUnlinkedCount', setter: 'setShowUnlinkedCount', icon: LinkIcon, label: 'Unlinked', color: 'text-amber-500' },
    { key: 'showBranchesCount', setter: 'setShowBranchesCount', icon: GitBranch, label: 'Branches', color: 'text-purple-500' },
    { key: 'showTriggersCount', setter: 'setShowTriggersCount', icon: Timer, label: 'Triggers', color: 'text-cyan-500' },
] as const;

export function StatsSection({ settings }: SectionProps) {
    return (
        <div className="space-y-3">
            <p className="text-xs text-muted-foreground">
                Choose which stats to show in the properties panel
            </p>

            {STATS_ITEMS.map(({ key, setter, icon: Icon, label, color }) => {
                const isChecked = settings[key as keyof typeof settings] as boolean;
                const setChecked = settings[setter as keyof typeof settings] as (v: boolean) => void;

                return (
                    <div key={key} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Icon className={`w-4 h-4 ${color}`} />
                            <Label className="text-sm">{label}</Label>
                        </div>
                        <Switch
                            checked={isChecked}
                            onCheckedChange={setChecked}
                        />
                    </div>
                );
            })}
        </div>
    );
}
