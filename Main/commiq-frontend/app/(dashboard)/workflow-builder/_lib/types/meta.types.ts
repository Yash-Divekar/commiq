/**
 * Extra Metadata Types
 * ====================
 * Type-specific metadata for workflow nodes
 */

export interface LocationMeta {
    latitude: number;
    longitude: number;
    name?: string;
    address?: string;
}

export interface ContactMeta {
    contact_name: string;
    phone_number: string;
    email?: string;
    organization?: string;
}

export interface MediaMeta {
    preview?: boolean;
    filename?: string;
    caption?: string;
}

export interface InteractiveMeta {
    button_text?: string;
}

export interface ReactionMeta {
    emoji: string;
    message_id: string;
}

export interface TemplateMeta {
    template_name: string;
    language_code: string;
    components: TemplateComponent[];
}

export interface TemplateComponent {
    type: 'header' | 'body' | 'button';
    parameters: TemplateParameter[];
}

export interface TemplateParameter {
    type: 'text' | 'image' | 'video' | 'document';
    text?: string;
    url?: string;
}

export interface FlowMeta {
    flow_id: string;
    flow_token?: string;
    flow_action: 'navigate' | 'data_exchange';
    flow_action_payload?: Record<string, unknown>;
}

export interface AudioMeta {
    url: string;
}

export interface StickerMeta {
    url: string;
}

export type ExtraMeta = Partial<
    LocationMeta & ContactMeta & MediaMeta & InteractiveMeta &
    ReactionMeta & TemplateMeta & FlowMeta & AudioMeta & StickerMeta
>;
