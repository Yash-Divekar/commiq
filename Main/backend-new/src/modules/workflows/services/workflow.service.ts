/**
 * Workflow Service - Complete Implementation  
 * ==========================================
 * 3-phase commit with listWorkflows, updateWorkflow, publishWorkflow, archiveWorkflow, deleteWorkflow
 */

import prisma from '../../../lib/prisma.js';
import type {
    CreateWorkflowRequest,
    CompleteWorkflowResponse,
    NodeIdMapping,
    WorkflowResponse,
} from '../types/workflow.types.js';
import { GraphVerifier } from '../utils/graph-verifier.js';
import { WorkflowLogger } from '../utils/logger.js';
import { WorkflowStatus, WorkflowMode } from '../../../generated/prisma/enums.js';

export class WorkflowService {
    /**
     * Create workflow - 3-phase commit + graph verification
     */
    async createWorkflow(
        organisationId: string,
        data: CreateWorkflowRequest
    ): Promise<CompleteWorkflowResponse> {
        WorkflowLogger.info('Creating workflow', undefined, { name: data.metadata.name });

        try {
            const result = await prisma.$transaction(async (tx) => {
                // PHASE 1: Create workflow root + triggers
                const workflow = await tx.workflowDefinition.create({
                    data: {
                        name: data.metadata.name,
                        description: data.metadata.description ?? null,
                        language: data.metadata.language || 'en',
                        status: WorkflowStatus.DRAFT,
                        mode: data.metadata.mode || WorkflowMode.STATELESS,
                        icon: data.metadata.icon ?? 'bot',
                        color: data.metadata.color ?? '#3b82f6',
                        organisationId,
                        phoneNumberId: data.metadata.phoneNumberId ?? null,
                        triggers: {
                            create: data.metadata.triggers.map((t) => ({
                                type: t.type,
                                pattern: t.pattern,
                                priority: t.priority ?? 100,
                                ...(t.metadata && { metadata: t.metadata }),
                            })),
                        },
                    },
                    include: { triggers: true },
                });

                WorkflowLogger.debug('Phase 1 complete', workflow.id, {
                    triggersCount: workflow.triggers.length,
                });

                // PHASE 2: Create all message nodes
                const nodeIdMap: NodeIdMapping = {};

                for (const nodeInput of data.nodes) {
                    const createdNode = await tx.messageNode.create({
                        data: {
                            workflowId: workflow.id,
                            type: nodeInput.type,
                            subtype: nodeInput.subtype ?? null,
                            headerType: nodeInput.headerType ?? null,
                            headerData: nodeInput.headerData ?? null,
                            bodyData: nodeInput.bodyData ?? null,
                            footerData: nodeInput.footerData ?? null,
                            // Store position in extraMeta along with other metadata
                            extraMeta: {
                                ...(nodeInput.extraMeta || {}),
                                position: nodeInput.position,
                            },
                        },
                    });

                    nodeIdMap[nodeInput.id] = createdNode.id;
                }

                WorkflowLogger.debug('Phase 2 complete', workflow.id, {
                    nodesCreated: Object.keys(nodeIdMap).length,
                });

                // PHASE 3: Create actions with resolved IDs
                for (const actionInput of data.actions) {
                    const resolvedFromId = nodeIdMap[actionInput.from_message_id];
                    const resolvedToId = actionInput.to_message_id
                        ? nodeIdMap[actionInput.to_message_id]
                        : null;

                    if (!resolvedFromId) {
                        throw new Error(`Invalid from_message_id: ${actionInput.from_message_id}`);
                    }

                    await tx.action.create({
                        data: {
                            workflowId: workflow.id,
                            fromMessageId: resolvedFromId,
                            toMessageId: resolvedToId ?? null,
                            actionType: actionInput.action_type,
                            title: actionInput.title,
                            description: actionInput.description ?? null,
                            delaySeconds: actionInput.delay_seconds ?? 0,
                            orderIndex: actionInput.orderIndex ?? null,
                            ...(actionInput.extra_data && { extraData: actionInput.extra_data }),
                        },
                    });
                }

                WorkflowLogger.debug('Phase 3 complete', workflow.id);

                // PHASE 3.5: Graph verification
                const nodes = await tx.messageNode.findMany({
                    where: { workflowId: workflow.id },
                });

                const actions = await tx.action.findMany({
                    where: { workflowId: workflow.id },
                });

                // Graph verification with business-friendly options
                const verificationResult = GraphVerifier.verify(nodes, actions, {
                    allowCircularReferences: true,  // Allow menu loops and re-prompt flows
                    warnOnOrphanedNodes: true,
                    requireStartNode: true,
                });

                if (!verificationResult.isValid) {
                    WorkflowLogger.error(
                        'Graph verification failed',
                        new Error('Invalid workflow graph'),
                        workflow.id,
                        { errors: verificationResult.errors }
                    );
                    throw new Error(
                        `Workflow graph validation failed: ${verificationResult.errors.map((e) => e.message).join(', ')}`
                    );
                }

                if (verificationResult.warnings.length > 0) {
                    WorkflowLogger.warn('Graph verification warnings', workflow.id, {
                        warnings: verificationResult.warnings,
                    });
                }

                WorkflowLogger.info('Workflow created successfully', workflow.id);

                return this.formatCompleteWorkflow(workflow, workflow.triggers, nodes, actions);
            });

            return result;
        } catch (error) {
            WorkflowLogger.error('Failed to create workflow', error as Error);
            throw error;
        }
    }

    /**
     * List workflows with pagination and filters
     */
    async listWorkflows(
        organisationId: string,
        options: {
            status?: WorkflowStatus;
            page: number;
            limit: number;
            phoneNumberId?: string;
        }
    ) {
        const { status, page, limit, phoneNumberId } = options;
        const skip = (page - 1) * limit;

        const where: any = { organisationId };
        if (status) where.status = status;
        if (phoneNumberId) where.phoneNumberId = phoneNumberId;

        const [workflows, total] = await Promise.all([
            prisma.workflowDefinition.findMany({
                where,
                include: {
                    triggers: true,
                    _count: {
                        select: { messageNodes: true, actions: true },
                    },
                },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
            }),
            prisma.workflowDefinition.count({ where }),
        ]);

        return {
            workflows,
            total,
            page,
            limit,
        };
    }

    /**
     * Get workflow by ID
     */
    async getWorkflowById(
        workflowId: string,
        organisationId: string,
        complete: boolean = false
    ) {
        const workflow = await prisma.workflowDefinition.findFirst({
            where: { id: workflowId, organisationId },
            include: complete
                ? {
                    triggers: true,
                    messageNodes: true,
                    actions: true,
                }
                : {
                    triggers: true,
                },
        });

        if (!workflow) {
            throw new Error('Workflow not found');
        }

        return workflow;
    }

    /**
     * Update workflow metadata
     */
    async updateWorkflow(
        workflowId: string,
        organisationId: string,
        updates: {
            name?: string;
            description?: string;
            language?: string;
            phoneNumberId?: string;
            mode?: typeof WorkflowMode[keyof typeof WorkflowMode];
            icon?: string;
            color?: string;
            metadata?: Record<string, any>;
        }
    ) {
        const workflow = await prisma.workflowDefinition.findFirst({
            where: { id: workflowId, organisationId },
        });

        if (!workflow) {
            throw new Error('Workflow not found');
        }

        // Build update data - mode/icon/color are now proper columns
        const { metadata: additionalMeta, ...restUpdates } = updates;

        // Only merge metadata if there's additional metadata to add
        const updateData: any = { ...restUpdates };
        if (additionalMeta) {
            const existingMeta = (workflow.metadata as Record<string, any>) || {};
            updateData.metadata = { ...existingMeta, ...additionalMeta };
        }

        const updated = await prisma.workflowDefinition.update({
            where: { id: workflowId },
            data: updateData,
        });

        WorkflowLogger.info('Workflow updated', workflowId, updates);

        return updated;
    }

    /**
     * Publish workflow
     */
    async publishWorkflow(workflowId: string, organisationId: string) {
        const workflow = await this.getWorkflowById(workflowId, organisationId, true);

        if (workflow.status === WorkflowStatus.PUBLISHED) {
            throw new Error('Workflow already published');
        }

        const updated = await prisma.workflowDefinition.update({
            where: { id: workflowId },
            data: {
                status: WorkflowStatus.PUBLISHED,
                publishedAt: new Date(),
            },
        });

        WorkflowLogger.info('Workflow published', workflowId);

        return updated;
    }

    /**
     * Archive workflow
     */
    async archiveWorkflow(workflowId: string, organisationId: string) {
        const workflow = await this.getWorkflowById(workflowId, organisationId);

        const updated = await prisma.workflowDefinition.update({
            where: { id: workflowId },
            data: {
                status: WorkflowStatus.ARCHIVED,
                archivedAt: new Date(),
            },
        });

        WorkflowLogger.info('Workflow archived', workflowId);

        return updated;
    }

    /**
     * Delete workflow
     */
    async deleteWorkflow(workflowId: string, organisationId: string) {
        const workflow = await this.getWorkflowById(workflowId, organisationId);

        await prisma.workflowDefinition.delete({
            where: { id: workflowId },
        });

        WorkflowLogger.info('Workflow deleted', workflowId);
    }

    /**
     * Duplicate workflow (Save as Copy)
     */
    async duplicateWorkflow(workflowId: string, organisationId: string, newName?: string) {
        const original = await this.getWorkflowById(workflowId, organisationId, true);

        const duplicated = await prisma.workflowDefinition.create({
            data: {
                name: newName || `${original.name} (Copy)`,
                description: original.description,
                language: original.language,
                status: 'DRAFT' as any,
                organisationId,
                phoneNumberId: original.phoneNumberId,
                triggers: {
                    create: (original as any).triggers?.map((t: any) => ({
                        type: t.type,
                        pattern: t.pattern,
                        priority: t.priority,
                        metadata: t.metadata,
                    })) || [],
                },
                messageNodes: {
                    create: (original as any).messageNodes?.map((n: any) => ({
                        type: n.type,
                        subtype: n.subtype,
                        positionX: n.positionX,
                        positionY: n.positionY,
                        headerType: n.headerType,
                        headerData: n.headerData,
                        bodyData: n.bodyData,
                        footerData: n.footerData,
                        extraMeta: n.extraMeta,
                    })) || [],
                },
                // Note: Actions will need ID mapping - simplified for now
            },
        });

        WorkflowLogger.info('Workflow duplicated', duplicated.id, {
            from: workflowId,
            name: duplicated.name,
        });

        return duplicated;
    }

    /**
     * Format complete workflow response
     */
    private formatCompleteWorkflow(workflow: any, triggers: any[], nodes: any[], actions: any[]): CompleteWorkflowResponse {
        return {
            id: workflow.id,
            name: workflow.name,
            description: workflow.description,
            language: workflow.language,
            version: workflow.version,
            status: workflow.status,
            organisationId: workflow.organisationId,
            phoneNumberId: workflow.phoneNumberId,
            createdAt: workflow.createdAt,
            updatedAt: workflow.updatedAt,
            publishedAt: workflow.publishedAt,
            archivedAt: workflow.archivedAt,
            triggers: triggers.map((t) => ({
                id: t.id,
                type: t.type,
                pattern: t.pattern,
                priority: t.priority,
                isActive: t.isActive,
                metadata: t.metadata as Record<string, any>,
            })),
            nodes: nodes.map((n) => ({
                id: n.id,
                type: n.type,
                subtype: n.subtype || undefined,
                positionX: n.positionX || undefined,
                positionY: n.positionY || undefined,
                headerType: n.headerType || undefined,
                headerData: n.headerData || undefined,
                bodyData: n.bodyData || undefined,
                footerData: n.footerData || undefined,
                extraMeta: (n.extraMeta as Record<string, any>) || undefined,
                validationStatus: n.validationStatus,
                validationErrors: (n.validationErrors as any[]) || undefined,
            })),
            actions: actions.map((a) => ({
                id: a.id,
                fromMessageId: a.fromMessageId,
                toMessageId: a.toMessageId || undefined,
                actionType: a.actionType,
                title: a.title,
                description: a.description || undefined,
                delaySeconds: a.delaySeconds || undefined,
                orderIndex: a.orderIndex || undefined,
                extraData: (a.extraData as Record<string, any>) || undefined,
            })),
        };
    }
}

export const workflowService = new WorkflowService();
