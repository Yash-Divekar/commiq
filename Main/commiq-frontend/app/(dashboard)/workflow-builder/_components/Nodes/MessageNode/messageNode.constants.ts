/**
 * Message Node Constants
 * ======================
 * Shared constants and style mappings
 */

import { Reply, List, Phone } from 'lucide-react';
import type { InteractiveSubtype } from '../../../_lib/types';

export const SUBTYPE_ICONS: Record<InteractiveSubtype, typeof Reply> = {
    reply: Reply,
    list: List,
    cta: Phone,
};

export const CORNER_RADIUS_CLASSES: Record<string, string> = {
    none: 'rounded-none',
    sm: 'rounded-md',
    md: 'rounded-lg',
    lg: 'rounded-xl',
    xl: 'rounded-2xl',
};

export const SHADOW_CLASSES: Record<string, string> = {
    none: 'shadow-none',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
};
