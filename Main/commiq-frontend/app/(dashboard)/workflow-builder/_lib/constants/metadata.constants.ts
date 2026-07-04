/**
 * Metadata Constants
 * ==================
 * Initial values and defaults for workflow metadata
 */

import type { WorkflowMetadata } from '../types';

/**
 * Default metadata for new workflows
 * Mode defaults to 'stateless' for simpler, scalable operation
 */
export const INITIAL_METADATA: WorkflowMetadata = {
    name: '',
    description: '',
    language: 'en',
    version: '1.0',
    mode: 'stateless',
    icon: 'bot',
    color: '#3b82f6',
    triggers: [],
    published: false,
    created_at: new Date().toISOString(),
};
