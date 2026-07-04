/**
 * Keyboard Shortcuts Hook
 * =======================
 * Hook for registering and handling keyboard shortcuts
 */

'use client';

import { useEffect, useCallback } from 'react';
import { findMatchingAction, type ShortcutAction } from './keyboardShortcuts';

type ShortcutHandler = (action: ShortcutAction) => void;

interface UseKeyboardShortcutsOptions {
    enabled?: boolean;
    preventDefaultAll?: boolean;
}

/**
 * Hook to handle keyboard shortcuts
 */
export function useKeyboardShortcuts(
    handler: ShortcutHandler,
    options: UseKeyboardShortcutsOptions = {}
) {
    const { enabled = true, preventDefaultAll = false } = options;

    const handleKeyDown = useCallback(
        (event: KeyboardEvent) => {
            // Ignore events from input fields
            const target = event.target as HTMLElement;
            if (
                target.tagName === 'INPUT' ||
                target.tagName === 'TEXTAREA' ||
                target.isContentEditable
            ) {
                return;
            }

            const action = findMatchingAction(event);
            if (action) {
                if (preventDefaultAll) {
                    event.preventDefault();
                }
                handler(action);
            }
        },
        [handler, preventDefaultAll]
    );

    useEffect(() => {
        if (!enabled) return;

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [enabled, handleKeyDown]);
}
