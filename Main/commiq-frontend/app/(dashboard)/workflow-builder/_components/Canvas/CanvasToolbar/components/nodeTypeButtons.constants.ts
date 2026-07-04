/**
 * Node Type Buttons - Constants
 * =============================
 * Configuration for node type buttons in the toolbar.
 */

import {
    MessageSquare,
    Image as ImageIcon,
    Video,
    FileText,
    MousePointer,
    MapPin,
    GitBranch,
    Workflow,
} from 'lucide-react';
import type { MessageType } from '../../../../_lib/types';
import type { LucideIcon } from 'lucide-react';

// ============================================================================
// Types
// ============================================================================

export interface NodeTypeButtonConfig {
    type: MessageType;
    label: string;
    icon: LucideIcon;
    color: string;
    borderColor: string;
    disabled?: boolean;
}

// ============================================================================
// Node Type Button Configuration
// ============================================================================

export const NODE_TYPE_BUTTONS: NodeTypeButtonConfig[] = [
    {
        type: 'text',
        label: 'Text',
        icon: MessageSquare,
        color: 'text-blue-500',
        borderColor: 'border-blue-400 dark:border-blue-600 hover:border-blue-600 dark:hover:border-blue-400'
    },
    {
        type: 'image',
        label: 'Image',
        icon: ImageIcon,
        color: 'text-emerald-500',
        borderColor: 'border-emerald-400 dark:border-emerald-600 hover:border-emerald-600 dark:hover:border-emerald-400'
    },
    {
        type: 'video',
        label: 'Video',
        icon: Video,
        color: 'text-purple-500',
        borderColor: 'border-purple-400 dark:border-purple-600 hover:border-purple-600 dark:hover:border-purple-400'
    },
    {
        type: 'document',
        label: 'Document',
        icon: FileText,
        color: 'text-amber-600',
        borderColor: 'border-amber-400 dark:border-amber-600 hover:border-amber-600 dark:hover:border-amber-400'
    },
    {
        type: 'interactive',
        label: 'Interactive',
        icon: MousePointer,
        color: 'text-pink-500',
        borderColor: 'border-pink-400 dark:border-pink-600 hover:border-pink-600 dark:hover:border-pink-400'
    },
    {
        type: 'location',
        label: 'Location',
        icon: MapPin,
        color: 'text-red-500',
        borderColor: 'border-red-400 dark:border-red-600 hover:border-red-600 dark:hover:border-red-400'
    },
    // Disabled / Future Types
    {
        type: 'flow',
        label: 'Flow',
        icon: GitBranch,
        color: 'text-teal-500',
        borderColor: 'border-teal-400 dark:border-teal-600',
        disabled: true
    },
    {
        type: 'template' as MessageType,
        label: 'Template',
        icon: Workflow,
        color: 'text-indigo-500',
        borderColor: 'border-indigo-400 dark:border-indigo-600',
        disabled: true
    },
    {
        type: 'audio',
        label: 'Audio',
        icon: MessageSquare,
        color: 'text-orange-500',
        borderColor: 'border-orange-400 dark:border-orange-600',
        disabled: true
    },
    {
        type: 'sticker',
        label: 'Sticker',
        icon: MessageSquare,
        color: 'text-yellow-500',
        borderColor: 'border-yellow-400 dark:border-yellow-600',
        disabled: true
    },
    {
        type: 'contact',
        label: 'Contact',
        icon: MessageSquare,
        color: 'text-cyan-500',
        borderColor: 'border-cyan-400 dark:border-cyan-600',
        disabled: true
    },
    {
        type: 'reaction',
        label: 'Reaction',
        icon: MessageSquare,
        color: 'text-rose-500',
        borderColor: 'border-rose-400 dark:border-rose-600',
        disabled: true
    },
];
