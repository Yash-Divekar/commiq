/**
 * Canvas Empty State
 * ==================
 * Empty state component shown when no nodes exist
 */

'use client';

import { memo } from 'react';

function EmptyStateComponent() {
    return (
        <div className="flex flex-col items-center justify-center max-w-md text-center p-8 pointer-events-auto">
            <div className="relative mb-6">
                <div className="absolute inset-0 animate-ping rounded-full bg-primary/10" style={{ animationDuration: '3s' }} />
                <div className="absolute inset-2 animate-ping rounded-full bg-primary/20" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }} />

                <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border border-primary/20">
                    <svg className="w-12 h-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
                        />
                    </svg>
                </div>
            </div>

            <h3 className="text-2xl font-semibold text-foreground mb-2">Create Your First Message</h3>
            <p className="text-muted-foreground mb-6">
                Click on any message type in the toolbar above to start building your WhatsApp workflow
            </p>

            <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 border border-border">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                    <span className="text-muted-foreground">Drag to move nodes</span>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 border border-border">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="text-muted-foreground">Click to edit</span>
                </div>
                <div className="col-span-2 flex items-center justify-center gap-2 p-3 rounded-lg bg-muted/50 border border-border">
                    <div className="w-2.5 h-2.5 rounded-full bg-violet-500" />
                    <span className="text-muted-foreground">Connect handles to create flow</span>
                </div>
            </div>
        </div>
    );
}

export const EmptyState = memo(EmptyStateComponent);
