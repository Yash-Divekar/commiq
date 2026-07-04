/**
 * Workflow Routes
 * ==============
 * Express routes for workflow APIs
 */

import { Router } from 'express';
import { workflowController } from '../controllers/workflow.controller.js';
import { previewUploadController } from '../controllers/preview-upload.controller.js';
import { validateRequest } from '../../../lib/validate-request.js';
import {
    createWorkflowContract,
    updateWorkflowContract,
    listWorkflowsQueryContract,
    getWorkflowQueryContract,
} from '../contracts/workflow.contract.js';

const router = Router();

// Create workflow
router.post(
    '/',
    validateRequest({ body: createWorkflowContract }),
    workflowController.createWorkflow.bind(workflowController)
);

// List workflows
router.get(
    '/',
    validateRequest({ query: listWorkflowsQueryContract }),
    workflowController.listWorkflows.bind(workflowController)
);

// Get workflow by ID
router.get(
    '/:id',
    validateRequest({ query: getWorkflowQueryContract }),
    workflowController.getWorkflowById.bind(workflowController)
);

// Update workflow
router.patch(
    '/:id',
    validateRequest({ body: updateWorkflowContract }),
    workflowController.updateWorkflow.bind(workflowController)
);

// Delete workflow
router.delete(
    '/:id',
    workflowController.deleteWorkflow.bind(workflowController)
);

// Publish workflow
router.post(
    '/:id/publish',
    workflowController.publishWorkflow.bind(workflowController)
);

// Archive workflow
router.post(
    '/:id/archive',
    workflowController.archiveWorkflow.bind(workflowController)
);

// Duplicate workflow
router.post(
    '/:id/duplicate',
    workflowController.duplicateWorkflow.bind(workflowController)
);

// Upload preview image
router.post(
    '/preview/upload',
    previewUploadController.uploadPreview.bind(previewUploadController)
);

export default router;

