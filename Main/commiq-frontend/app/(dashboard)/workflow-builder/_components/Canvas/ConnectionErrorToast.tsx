/**
 * WhatsApp Workflow Builder - Connection Error Toast
 * ===================================================
 * Shows connection errors as animated toast.
 */

'use client';

import { useEffect, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLastConnectionError, useActionStore } from '../../_store';

// ============================================================================
// Component
// ============================================================================

export function ConnectionErrorToast() {
    const error = useLastConnectionError();
    const { clearConnectionError } = useActionStore();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (error) {
            setIsVisible(true);
            const timer = setTimeout(() => {
                setIsVisible(false);
                setTimeout(clearConnectionError, 300); // Wait for animation
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [error, clearConnectionError]);

    if (!error) return null;

    return (
        <div
            className={cn(
                'flex items-center gap-3 px-4 py-3',
                'bg-destructive text-destructive-foreground',
                'rounded-lg shadow-lg',
                'transition-all duration-300',
                isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 -translate-y-2 pointer-events-none'
            )}
        >
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm font-medium">{error.message}</span>
            <button
                onClick={() => {
                    setIsVisible(false);
                    setTimeout(clearConnectionError, 300);
                }}
                className="ml-2 p-1 rounded-full hover:bg-white/10 transition-colors"
            >
                <X className="w-3.5 h-3.5" />
            </button>
        </div>
    );
}
