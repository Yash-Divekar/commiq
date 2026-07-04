/**
 * WhatsApp Workflow Builder - Metadata Store
 * ===========================================
 * Zustand store for workflow metadata including triggers and execution mode.
 */

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { WorkflowMetadata, WorkflowTrigger, WorkflowMode } from '../_lib/types';
import { INITIAL_METADATA } from '../_lib/constants';

// ============================================================================
// Store State Interface
// ============================================================================

interface MetadataState {
    metadata: WorkflowMetadata;
    isDirty: boolean;
}

// ============================================================================
// Store Actions Interface
// ============================================================================

interface MetadataActions {
    setMetadata: (updates: Partial<WorkflowMetadata>) => void;
    resetMetadata: () => void;

    // Trigger helpers
    addTrigger: (trigger: WorkflowTrigger) => void;
    updateTrigger: (index: number, trigger: WorkflowTrigger) => void;
    removeTrigger: (index: number) => void;

    // Mode helpers
    setMode: (mode: WorkflowMode) => void;

    // Dirty state
    markClean: () => void;
}

// ============================================================================
// Store Implementation
// ============================================================================

export const useMetadataStore = create<MetadataState & MetadataActions>()(
    immer((set) => ({
        // Initial State
        metadata: { ...INITIAL_METADATA },
        isDirty: false,

        // ========================================================================
        // Actions
        // ========================================================================

        setMetadata: (updates) => {
            set((state) => {
                Object.assign(state.metadata, updates, {
                    updated_at: new Date().toISOString(),
                });
                state.isDirty = true;
            });
        },

        resetMetadata: () => {
            set((state) => {
                state.metadata = {
                    ...INITIAL_METADATA,
                    created_at: new Date().toISOString(),
                };
                state.isDirty = false;
            });
        },

        // ========================================================================
        // Trigger Helpers
        // ========================================================================

        addTrigger: (trigger) => {
            set((state) => {
                state.metadata.triggers.push(trigger);
                state.metadata.updated_at = new Date().toISOString();
                state.isDirty = true;
            });
        },

        updateTrigger: (index, trigger) => {
            set((state) => {
                if (index >= 0 && index < state.metadata.triggers.length) {
                    state.metadata.triggers[index] = trigger;
                    state.metadata.updated_at = new Date().toISOString();
                    state.isDirty = true;
                }
            });
        },

        removeTrigger: (index) => {
            set((state) => {
                if (index >= 0 && index < state.metadata.triggers.length) {
                    state.metadata.triggers.splice(index, 1);
                    state.metadata.updated_at = new Date().toISOString();
                    state.isDirty = true;
                }
            });
        },

        // ========================================================================
        // Mode Helpers
        // ========================================================================

        setMode: (mode) => {
            set((state) => {
                state.metadata.mode = mode;
                state.metadata.updated_at = new Date().toISOString();
                state.isDirty = true;
            });
        },

        // ========================================================================
        // Dirty State
        // ========================================================================

        markClean: () => {
            set((state) => {
                state.isDirty = false;
            });
        },
    }))
);

// ============================================================================
// Selector Hooks
// ============================================================================

export const useMetadata = () => useMetadataStore((state) => state.metadata);
export const useWorkflowName = () => useMetadataStore((state) => state.metadata.name);
export const useWorkflowMode = () => useMetadataStore((state) => state.metadata.mode);
export const useTriggers = () => useMetadataStore((state) => state.metadata.triggers);
export const useIsDirty = () => useMetadataStore((state) => state.isDirty);
