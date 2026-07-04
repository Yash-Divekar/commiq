/**
 * Shared Components - Kbd
 * =======================
 * Keyboard shortcut badge component.
 */

import { cn } from '@/lib/utils';

interface KbdProps {
    children: React.ReactNode;
    className?: string;
}

export function Kbd({ children, className }: KbdProps) {
    return (
        <kbd
            className={cn(
                'text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded font-mono',
                className
            )}
        >
            {children}
        </kbd>
    );
}
