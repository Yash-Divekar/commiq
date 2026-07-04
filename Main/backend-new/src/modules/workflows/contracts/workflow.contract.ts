/**
 * Workflow Validation Contracts (Zod)
 * ===================================
 * Request validation schemas for workflow APIs
 */

import { z } from 'zod';

// Enum schemas matching Prisma enums (case-insensitive)
export const triggerTypeSchema = z.enum(['LITERAL', 'STARTS_WITH', 'ENDS_WITH', 'CONTAINS', 'REGEX', 'DASHBOARD']).or(
    z.string().transform(val => val.toUpperCase() as any)
);
export const messageTypeSchema = z.enum(['TEXT', 'IMAGE', 'VIDEO', 'DOCUMENT', 'AUDIO', 'STICKER', 'LOCATION', 'CONTACT', 'REACTION', 'TEMPLATE', 'INTERACTIVE', 'FLOW']).or(
    z.string().transform(val => val.toUpperCase() as any)
);
export const interactiveSubtypeSchema = z.enum(['REPLY_BUTTON', 'LIST', 'CTA_URL', 'CTA', 'PRODUCT', 'PRODUCT_LIST', 'LOCATION_REQUEST', 'ADDRESS_MESSAGE', 'CATALOG']).or(
    z.string().transform(val => {
        // Map common frontend values
        const upper = val.toUpperCase();
        if (upper === 'REPLY') return 'REPLY_BUTTON';
        return upper;
    })
);
export const headerTypeSchema = z.enum(['TEXT', 'IMAGE', 'VIDEO', 'DOCUMENT']).or(
    z.string().transform(val => val.toUpperCase() as any)
);
export const actionTypeSchema = z.enum(['REPLY', 'NAVIGATE', 'CTA_URL', 'FLOW', 'LIST_ITEM', 'LIST']).or(
    z.string().transform(val => val.toUpperCase() as any)
);

// Trigger input schema
const triggerInputSchema = z.object({
    type: triggerTypeSchema,
    pattern: z.string().min(1, 'Pattern cannot be empty'),
    priority: z.number().int().min(1).max(1000).optional(),
    metadata: z.record(z.any()).optional(),
});

// Node input schema
const nodeInputSchema = z.object({
    id: z.string().min(1, 'Node ID required'),
    type: messageTypeSchema,
    subtype: interactiveSubtypeSchema.optional().nullable(),
    position: z.object({ x: z.number(), y: z.number() }).optional(),
    headerType: headerTypeSchema.optional().nullable(),
    headerData: z.string().optional().nullable(),
    bodyData: z.string().max(4096, 'Body exceeds 4096 chars').optional().nullable(),
    footerData: z.string().max(60, 'Footer exceeds 60 chars').optional().nullable(),
    extraMeta: z.record(z.any()).optional().nullable(),
});

// Action input schema
const actionInputSchema = z.object({
    from_message_id: z.string().min(1, 'Source message ID required'),
    to_message_id: z.string().optional().nullable(),
    action_type: actionTypeSchema,
    title: z.string().min(1, 'Action title required').max(100),
    description: z.string().optional().nullable(),
    delay_seconds: z.number().min(0).max(3600).optional(),
    orderIndex: z.number().int().min(0).optional(),
    extra_data: z.record(z.any()).optional(),
});

// Create workflow contract
export const createWorkflowContract = z.object({
    metadata: z.object({
        name: z.string().min(1, 'Workflow name required').max(255),
        description: z.string().optional().nullable(),
        language: z.string().max(5).optional().default('en'),
        phoneNumberId: z.string().optional().nullable(),
        triggers: z.array(triggerInputSchema).min(1, 'At least one trigger required'),
    }),
    nodes: z.array(nodeInputSchema).min(1, 'At least one node required'),
    actions: z.array(actionInputSchema),
});

// Update workflow contract
export const updateWorkflowContract = z.object({
    name: z.string().min(1).max(255).optional(),
    description: z.string().optional().nullable(),
    language: z.string().max(5).optional(),
    phoneNumberId: z.string().optional().nullable(),
    metadata: z.record(z.any()).optional(),
});

// Query params
export const listWorkflowsQueryContract = z.object({
    status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional(),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(20),
    phoneNumberId: z.string().optional(),
});

export const getWorkflowQueryContract = z.object({
    complete: z.coerce.boolean().optional().default(false),
});

export type CreateWorkflowInput = z.infer<typeof createWorkflowContract>;
export type UpdateWorkflowInput = z.infer<typeof updateWorkflowContract>;
export type ListWorkflowsQuery = z.infer<typeof listWorkflowsQueryContract>;
export type GetWorkflowQuery = z.infer<typeof getWorkflowQueryContract>;
