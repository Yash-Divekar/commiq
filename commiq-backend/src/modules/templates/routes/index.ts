/**
 * Template Routes
 * Defines all routes for WhatsApp template operations
 */

import { Router } from 'express';
import {
    getAllTemplates,
    getTemplateById,
    getTemplateByName,
    createTemplate,
    updateTemplate,
    deleteTemplate,
    checkTemplateNameAvailability,
    getTemplatesCount,
    getAnalytics,
    getTemplateAnalytics,
} from '../controller/TemplateController.js';

const router = Router();

// Analytics routes (MUST be before generic :id routes to avoid collision)
router.get('/api/v1/templates/analytics/overview', getAnalytics);
router.get('/api/v1/templates/:id/analytics', getTemplateAnalytics);

// Template CRUD operations
router.get('/api/v1/templates', getAllTemplates);
router.get('/api/v1/templates/:id', getTemplateById);
router.get('/api/v1/templates/name/:name', getTemplateByName);
router.post('/api/v1/templates', createTemplate);
router.put('/api/v1/templates/:id', updateTemplate);
router.delete('/api/v1/templates/:name', deleteTemplate);

// Template utilities
router.get('/api/v1/templates/check-name/:name', checkTemplateNameAvailability);
router.get('/api/v1/templates/stats/count', getTemplatesCount);

export default router;
