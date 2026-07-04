/**
 * Payload Transform
 * =================
 * Transforms frontend state to API payload format
 */

import { getWorkflowState } from '../../_store';
import type { CreateWorkflowPayload } from '../../_lib/api/workflow-api';

// Type mappings
const TRIGGER_TYPE_MAP: Record<string, string> = {
    exact: 'LITERAL',
    starts_with: 'STARTS_WITH',
    ends_with: 'ENDS_WITH',
    contains: 'CONTAINS',
    regex: 'REGEX',
};

const ACTION_TYPE_MAP: Record<string, string> = {
    reply: 'REPLY',
    list: 'LIST_ITEM',
    cta_url: 'CTA_URL',
    flow: 'FLOW',
    navigate: 'NAVIGATE',
};

const SUBTYPE_MAP: Record<string, string> = {
    reply: 'REPLY_BUTTON',
    list: 'LIST',
    cta: 'CTA_URL',
};

function mapTriggerType(type: string): string {
    return TRIGGER_TYPE_MAP[type.toLowerCase()] || type.toUpperCase();
}

function mapActionType(type: string): string {
    return ACTION_TYPE_MAP[type.toLowerCase()] || type.toUpperCase();
}

function mapSubtype(subtype: string | undefined): string | undefined {
    if (!subtype) return undefined;
    return SUBTYPE_MAP[subtype.toLowerCase()] || subtype.toUpperCase();
}

export function transformToPayload(
    state: ReturnType<typeof getWorkflowState>
): CreateWorkflowPayload {
    return {
        metadata: {
            name: state.metadata.name!.trim(),
            description: state.metadata.description?.trim() || undefined,
            language: state.metadata.language || 'en',
            triggers: (state.metadata.triggers || []).map((t) => ({
                type: mapTriggerType(t.type),
                pattern: t.value.trim(),
                priority: 100,
            })),
        },
        nodes: state.nodes.map((node) => ({
            id: node.id,
            type: node.type.toUpperCase(),
            subtype: mapSubtype(node.subtype),
            position: node.position,
            headerType: node.header_type?.toUpperCase(),
            headerData: node.header_data || undefined,
            bodyData: node.body_data || undefined,
            footerData: node.footer_data || undefined,
            extraMeta: node.extra_meta || undefined,
        })),
        actions: state.actions.map((action) => ({
            from_message_id: action.from_message_id,
            to_message_id: action.to_message_id || undefined,
            action_type: mapActionType(action.action_type),
            title: action.title.trim(),
            description: action.description?.trim() || undefined,
            delay_seconds: action.delay_seconds || 0,
        })),
    };
}
