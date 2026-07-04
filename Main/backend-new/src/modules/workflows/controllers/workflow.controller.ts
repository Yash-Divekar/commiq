/**
 * Workflow Controller
 * ==================
 * Express controllers for workflow CRUD operations
 */

import type { Request, Response, NextFunction } from 'express';
import { workflowService } from '../services/workflow.service.js';
import { WorkflowLogger } from '../utils/logger.js';
import type { CreateWorkflowInput, UpdateWorkflowInput } from '../contracts/workflow.contract.js';

export class WorkflowController {
    /**
     * Create new workflow
     * POST /api/workflows
     */
    async createWorkflow(req: Request, res: Response, next: NextFunction) {
        try {
            const organisationId = req.authContext?.organisationId;
            if (!organisationId) {
                return res.status(401).json({ error: 'Organisation context required' });
            }

            const data = req.body as CreateWorkflowInput;
            const result = await workflowService.createWorkflow(organisationId, data);

            res.status(201).json({
                success: true,
                message: 'Workflow created successfully',
                data: result,
            });
        } catch (error) {
            WorkflowLogger.error('Create workflow failed', error as Error);
            next(error);
        }
    }

    /**
     * List workflows
     * GET /api/workflows
     */
    async listWorkflows(req: Request, res: Response, next: NextFunction) {
        try {
            const organisationId = req.authContext?.organisationId;
            if (!organisationId) {
                return res.status(401).json({ error: 'Organisation context required' });
            }

            const { status, page = 1, limit = 20, phoneNumberId } = req.query;

            const result = await workflowService.listWorkflows(organisationId, {
                status: status as any,
                page: Number(page),
                limit: Number(limit),
                phoneNumberId: phoneNumberId as string,
            });

            res.json({
                success: true,
                data: result.workflows,
                pagination: {
                    page: result.page,
                    limit: result.limit,
                    total: result.total,
                    totalPages: Math.ceil(result.total / result.limit),
                },
            });
        } catch (error) {
            WorkflowLogger.error('List workflows failed', error as Error);
            next(error);
        }
    }

    /**
     * Get workflow by ID
     * GET /api/workflows/:id
     */
    async getWorkflowById(req: Request, res: Response, next: NextFunction) {
        try {
            const organisationId = req.authContext?.organisationId;
            if (!organisationId) {
                return res.status(401).json({ error: 'Organisation context required' });
            }

            const { id } = req.params;
            const { complete = 'false' } = req.query;

            const workflow = await workflowService.getWorkflowById(
                id,
                organisationId,
                complete === 'true'
            );

            res.json({ success: true, data: workflow });
        } catch (error) {
            if ((error as Error).message === 'Workflow not found') {
                return res.status(404).json({ error: 'Workflow not found' });
            }
            WorkflowLogger.error('Get workflow failed', error as Error);
            next(error);
        }
    }

    /**
     * Update workflow
     * PATCH /api/workflows/:id
     */
    async updateWorkflow(req: Request, res: Response, next: NextFunction) {
        try {
            const organisationId = req.authContext?.organisationId;
            if (!organisationId) {
                return res.status(401).json({ error: 'Organisation context required' });
            }

            const { id } = req.params;
            const updates = req.body as UpdateWorkflowInput;

            const workflow = await workflowService.updateWorkflow(id, organisationId, updates);

            res.json({
                success: true,
                message: 'Workflow updated successfully',
                data: workflow,
            });
        } catch (error) {
            WorkflowLogger.error('Update workflow failed', error as Error);
            next(error);
        }
    }

    /**
     * Delete workflow
     * DELETE /api/workflows/:id
     */
    async deleteWorkflow(req: Request, res: Response, next: NextFunction) {
        try {
            const organisationId = req.authContext?.organisationId;
            if (!organisationId) {
                return res.status(401).json({ error: 'Organisation context required' });
            }

            const { id } = req.params;

            await workflowService.deleteWorkflow(id, organisationId);

            res.json({
                success: true,
                message: 'Workflow deleted successfully',
            });
        } catch (error) {
            WorkflowLogger.error('Delete workflow failed', error as Error);
            next(error);
        }
    }

    /**
     * Publish workflow
     * POST /api/workflows/:id/publish
     */
    async publishWorkflow(req: Request, res: Response, next: NextFunction) {
        try {
            const organisationId = req.authContext?.organisationId;
            if (!organisationId) {
                return res.status(401).json({ error: 'Organisation context required' });
            }

            const { id } = req.params;

            const workflow = await workflowService.publishWorkflow(id, organisationId);

            res.json({
                success: true,
                message: 'Workflow published successfully',
                data: workflow,
            });
        } catch (error) {
            WorkflowLogger.error('Publish workflow failed', error as Error);
            next(error);
        }
    }

    /**
     * Archive workflow
     * POST /api/workflows/:id/archive
     */
    async archiveWorkflow(req: Request, res: Response, next: NextFunction) {
        try {
            const organisationId = req.authContext?.organisationId;
            if (!organisationId) {
                return res.status(401).json({ error: 'Organisation context required' });
            }

            const { id } = req.params;

            const workflow = await workflowService.archiveWorkflow(id, organisationId);

            res.json({
                success: true,
                message: 'Workflow archived successfully',
                data: workflow,
            });
        } catch (error) {
            WorkflowLogger.error('Archive workflow failed', error as Error);
            next(error);
        }
    }

    /**
     * Duplicate workflow
     * POST /api/workflows/:id/duplicate
     */
    async duplicateWorkflow(req: Request, res: Response, next: NextFunction) {
        try {
            const organisationId = req.authContext?.organisationId;
            if (!organisationId) {
                return res.status(401).json({ error: 'Organisation context required' });
            }

            const { id } = req.params;
            const { name } = req.body || {};

            const workflow = await workflowService.duplicateWorkflow(id, organisationId, name);

            res.json({
                success: true,
                message: 'Workflow duplicated successfully',
                data: workflow,
            });
        } catch (error) {
            WorkflowLogger.error('Duplicate workflow failed', error as Error);
            next(error);
        }
    }
}

export const workflowController = new WorkflowController();
