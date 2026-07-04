/**
 * Section Props Interface
 * =======================
 * Shared props for all property sections
 */

import type { WorkflowNode, HeaderType, InteractiveSubtype } from '../../../../_lib/types';

export interface SectionProps {
    node: WorkflowNode;
    onUpdate: (updates: Partial<WorkflowNode>) => void;
}

export interface BodySectionProps extends SectionProps {
    value: string;
    onChange: (value: string) => void;
    onBlur: () => void;
    label?: string;
    placeholder?: string;
    maxLength?: number;
}

export interface MediaSectionProps extends SectionProps {
    value: string;
    onChange: (value: string) => void;
    onBlur: () => void;
    mediaType: 'image' | 'video' | 'document' | 'audio' | 'sticker';
}

export interface HeaderSectionProps extends SectionProps {
    headerType: HeaderType;
    headerData: string;
    onHeaderTypeChange: (type: HeaderType) => void;
    onHeaderDataChange: (value: string) => void;
    onBlur: () => void;
}

export interface InteractiveSectionProps extends SectionProps {
    subtype: InteractiveSubtype;
    onSubtypeChange: (subtype: InteractiveSubtype) => void;
}
