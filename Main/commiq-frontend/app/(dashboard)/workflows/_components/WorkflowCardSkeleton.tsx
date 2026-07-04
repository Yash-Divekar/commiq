/**
 * WorkflowCardSkeleton Component
 * ==============================
 * Loading skeleton matching new card layout
 */

import { Skeleton } from '@/components/ui/skeleton';
import { Card } from '@/components/ui/card';

export function WorkflowCardSkeleton() {
    return (
        <Card className="flex flex-col overflow-hidden border-border/50 dark:border-zinc-800">
            {/* Header skeleton */}
            <div className="p-3 border-b border-border/30 dark:border-zinc-800">
                <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                            <Skeleton className="h-4 w-28" />
                            <Skeleton className="h-4 w-12 rounded" />
                        </div>
                        <Skeleton className="h-3 w-full" />
                    </div>
                    <div className="flex gap-1.5">
                        <Skeleton className="h-7 w-14" />
                        <Skeleton className="h-7 w-20" />
                    </div>
                </div>
            </div>

            {/* Preview skeleton */}
            <Skeleton className="h-[100px] rounded-none" />

            {/* Footer skeleton */}
            <div className="px-3 py-2 border-t border-border/30 dark:border-zinc-800 flex justify-between">
                <div className="flex gap-1">
                    <Skeleton className="h-4 w-14 rounded-full" />
                    <Skeleton className="h-4 w-12 rounded-full" />
                </div>
                <Skeleton className="h-7 w-7" />
            </div>
        </Card>
    );
}

export function WorkflowCardSkeletonGrid({ count = 4 }: { count?: number }) {
    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <WorkflowCardSkeleton key={i} />
            ))}
        </>
    );
}
