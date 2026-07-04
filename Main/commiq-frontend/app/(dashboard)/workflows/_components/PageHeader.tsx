/**
 * PageHeader Component
 * ====================
 * Header section with title and create button
 */

import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    onCreate: () => void;
}

export function PageHeader({ title, subtitle, onCreate }: PageHeaderProps) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
                {subtitle && (
                    <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
                )}
            </div>
            <Button onClick={onCreate} className="gap-2 shrink-0">
                <Plus className="w-4 h-4" />
                New Workflow
            </Button>
        </div>
    );
}
