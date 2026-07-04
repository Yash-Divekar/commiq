/**
 * WhatsApp Workflow Engine - Types
 * =================================
 * Type definitions for the WhatsApp workflow execution engine
 */

// ============================================================================
// WhatsApp Webhook Types (Cloud API)
// ============================================================================

export interface WhatsAppWebhookPayload {
    object: 'whatsapp_business_account';
    entry: WebhookEntry[];
}

export interface WebhookEntry {
    id: string;
    changes: WebhookChange[];
}

export interface WebhookChange {
    value: {
        messaging_product: 'whatsapp';
        metadata: {
            display_phone_number: string;
            phone_number_id: string;
        };
        contacts?: WebhookContact[];
        messages?: IncomingMessage[];
        statuses?: MessageStatus[];
    };
    field: 'messages';
}

export interface WebhookContact {
    profile: { name: string };
    wa_id: string;
}

export interface IncomingMessage {
    from: string;
    id: string;
    timestamp: string;
    type: 'text' | 'image' | 'video' | 'audio' | 'document' | 'location' | 'contacts' | 'interactive' | 'button';
    text?: { body: string };
    interactive?: {
        type: 'button_reply' | 'list_reply';
        button_reply?: { id: string; title: string };
        list_reply?: { id: string; title: string; description?: string };
    };
    button?: { text: string; payload: string };
    image?: MediaContent;
    video?: MediaContent;
    audio?: MediaContent;
    document?: MediaContent & { filename?: string };
    location?: { latitude: number; longitude: number; name?: string; address?: string };
}

export interface MediaContent {
    id: string;
    mime_type: string;
    sha256?: string;
    caption?: string;
}

export interface MessageStatus {
    id: string;
    status: 'sent' | 'delivered' | 'read' | 'failed';
    timestamp: string;
    recipient_id: string;
    errors?: { code: number; title: string }[];
}

// ============================================================================
// Outgoing Message Types
// ============================================================================

export interface OutgoingMessage {
    messaging_product: 'whatsapp';
    recipient_type: 'individual';
    to: string;
    type: 'text' | 'image' | 'video' | 'audio' | 'document' | 'interactive' | 'template' | 'location';
    text?: { body: string; preview_url?: boolean };
    interactive?: InteractiveMessage;
    image?: MediaOutgoing;
    video?: MediaOutgoing;
    audio?: MediaOutgoing;
    document?: MediaOutgoing & { filename?: string };
    location?: { latitude: number; longitude: number; name?: string; address?: string };
}

export interface InteractiveMessage {
    type: 'button' | 'list';
    header?: {
        type: 'text' | 'image' | 'video' | 'document';
        text?: string;
        image?: { link: string };
        video?: { link: string };
        document?: { link: string; filename?: string };
    };
    body: { text: string };
    footer?: { text: string };
    action: InteractiveAction;
}

export interface InteractiveAction {
    buttons?: Array<{
        type: 'reply';
        reply: { id: string; title: string };
    }>;
    button?: string;
    sections?: Array<{
        title?: string;
        rows: Array<{
            id: string;
            title: string;
            description?: string;
        }>;
    }>;
}

export interface MediaOutgoing {
    link?: string;
    id?: string;
    caption?: string;
}

// ============================================================================
// Workflow Execution Types
// ============================================================================

export interface ConversationSession {
    id: string;
    phoneNumber: string;           // User's phone number
    whatsappPhoneId: string;       // Business phone number ID
    organisationId: string;
    workflowId: string;
    currentNodeId: string;
    previousNodeIds: string[];     // Navigation history
    variables: Record<string, any>; // User input storage
    createdAt: Date;
    updatedAt: Date;
    expiresAt: Date;
}

export interface WorkflowExecutionContext {
    session: ConversationSession;
    incomingMessage: IncomingMessage;
    userPhoneNumber: string;
    whatsappPhoneId: string;
    organisationId: string;
}

export interface TriggerMatchResult {
    matched: boolean;
    workflowId?: string;
    triggerId?: string;
    triggerType?: string;
}

export interface NodeExecutionResult {
    success: boolean;
    nextNodeId?: string;
    messageSent: boolean;
    error?: string;
}
