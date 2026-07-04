/**
 * Use History Hook
 * ================
 * Custom hook for managing undo/redo state.
 */

'use client';

import { useState, useCallback, useEffect } from 'react';
import { useNodeStore, useActionStore } from '../../../../_store';

// ============================================================================
// Types
// ============================================================================

interface HistoryEntry {
    nodes: ReturnType<typeof useNodeStore.getState>['nodes'];
    actions: ReturnType<typeof useActionStore.getState>['actions'];
}

interface UseHistoryOptions {
    onToggleMinimap?: () => void;
}

interface UseHistoryReturn {
    canUndo: boolean;
    canRedo: boolean;
    saveToHistory: () => void;
    handleUndo: () => void;
    handleRedo: () => void;
}

// ============================================================================
// Hook
// ============================================================================

export function useHistory({ onToggleMinimap }: UseHistoryOptions = {}): UseHistoryReturn {
    const [history, setHistory] = useState<HistoryEntry[]>([]);
    const [historyIndex, setHistoryIndex] = useState(-1);

    const canUndo = historyIndex > 0;
    const canRedo = historyIndex < history.length - 1;

    const saveToHistory = useCallback(() => {
        const nodes = useNodeStore.getState().nodes;
        const actions = useActionStore.getState().actions;

        setHistory((prev) => {
            const newHistory = prev.slice(0, historyIndex + 1);
            newHistory.push({ nodes: [...nodes], actions: [...actions] });
            return newHistory;
        });
        setHistoryIndex((prev) => prev + 1);
    }, [historyIndex]);

    const handleUndo = useCallback(() => {
        if (!canUndo) return;
        const prevState = history[historyIndex - 1];
        if (prevState) {
            useNodeStore.getState().setNodes(prevState.nodes);
            useActionStore.getState().setActions(prevState.actions);
            setHistoryIndex((prev) => prev - 1);
        }
    }, [canUndo, history, historyIndex]);

    const handleRedo = useCallback(() => {
        if (!canRedo) return;
        const nextState = history[historyIndex + 1];
        if (nextState) {
            useNodeStore.getState().setNodes(nextState.nodes);
            useActionStore.getState().setActions(nextState.actions);
            setHistoryIndex((prev) => prev + 1);
        }
    }, [canRedo, history, historyIndex]);

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey && e.key === 'm') {
                e.preventDefault();
                onToggleMinimap?.();
            }
            if (e.ctrlKey && !e.shiftKey && e.key === 'z') {
                e.preventDefault();
                handleUndo();
            }
            if (e.ctrlKey && e.shiftKey && e.key === 'z') {
                e.preventDefault();
                handleRedo();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [historyIndex, history, onToggleMinimap, handleUndo, handleRedo]);

    return {
        canUndo,
        canRedo,
        saveToHistory,
        handleUndo,
        handleRedo,
    };
}
