/**
 * WhatsApp API Constraints
 * ========================
 * Size and format limits from WhatsApp Business API
 */

export interface WhatsAppConstraints {
    text: { maxBodyLength: 4096 };
    image: { maxSize: 5_242_880; formats: ['.jpg', '.jpeg', '.png'] };
    video: { maxSize: 16_777_216; formats: ['.mp4'] };
    document: { maxSize: 104_857_600; formats: ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx'] };
    interactive: {
        maxBodyLength: 1024;
        maxFooterLength: 60;
        reply: { maxButtons: 3; maxButtonLength: 20 };
        list: { maxItems: 10; maxTitleLength: 24; maxDescriptionLength: 72 };
        cta: { maxButtons: 2 };
    };
}

export const WHATSAPP_CONSTRAINTS: WhatsAppConstraints = {
    text: { maxBodyLength: 4096 },
    image: { maxSize: 5_242_880, formats: ['.jpg', '.jpeg', '.png'] },
    video: { maxSize: 16_777_216, formats: ['.mp4'] },
    document: { maxSize: 104_857_600, formats: ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx'] },
    interactive: {
        maxBodyLength: 1024,
        maxFooterLength: 60,
        reply: { maxButtons: 3, maxButtonLength: 20 },
        list: { maxItems: 10, maxTitleLength: 24, maxDescriptionLength: 72 },
        cta: { maxButtons: 2 },
    },
};

export interface NodeTypeConfig {
    type: string;
    label: string;
    icon: string;
    color: string;
    disabled?: boolean;
}

export const NODE_TYPE_CONFIGS: NodeTypeConfig[] = [
    { type: 'text', label: 'Text', icon: 'MessageSquare', color: 'blue' },
    { type: 'image', label: 'Image', icon: 'Image', color: 'emerald' },
    { type: 'video', label: 'Video', icon: 'Video', color: 'purple' },
    { type: 'document', label: 'Document', icon: 'FileText', color: 'amber' },
    { type: 'audio', label: 'Audio', icon: 'Music', color: 'orange' },
    { type: 'sticker', label: 'Sticker', icon: 'Smile', color: 'yellow' },
    { type: 'interactive', label: 'Interactive', icon: 'MousePointer', color: 'pink' },
    { type: 'location', label: 'Location', icon: 'MapPin', color: 'red' },
    { type: 'contact', label: 'Contact', icon: 'Users', color: 'cyan' },
    { type: 'reaction', label: 'Reaction', icon: 'Heart', color: 'rose' },
    { type: 'template', label: 'Template', icon: 'LayoutTemplate', color: 'indigo' },
    { type: 'flow', label: 'Flow', icon: 'GitBranch', color: 'teal' },
];
