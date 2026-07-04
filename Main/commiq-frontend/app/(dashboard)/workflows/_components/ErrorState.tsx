/**
 * ErrorState Component
 * ====================
 * Displayed when an error occurs fetching workflows
 */

import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ErrorStateProps {
    message: string;
    onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4">
            <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                <AlertCircle className="w-8 h-8 text-destructive" />
            </div>
            <h3 className="text-lg font-semibold mb-1">Something went wrong</h3>
            <p className="text-sm text-muted-foreground text-center max-w-sm mb-6">
                {message}
            </p>
            <Button variant="outline" onClick={onRetry} className="gap-2">
                <RefreshCw className="w-4 h-4" />
                Try Again
            </Button>
        </div>
    );
}
