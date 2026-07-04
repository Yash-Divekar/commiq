/**
 * Terminal Message Indicator
 * ==========================
 * Indicator for non-interactive (terminal) messages
 */

'use client';

import { memo } from 'react';
import { AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

function TerminalIndicatorComponent() {
    return (
        <div className="px-3 pb-3">
            <div className={cn(
                'flex items-center gap-2 px-3 py-2 rounded-lg',
                'bg-muted/50 border border-dashed border-muted-foreground/20'
            )}>
                <AlertCircle className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Terminal Message</span>
            </div>
        </div>
    );
}

export const TerminalIndicator = memo(TerminalIndicatorComponent);
