/**
 * Template Controller
 * Handles HTTP requests/responses for WhatsApp template operations
 * Delegates business logic to MetaService
 */

import { Request, Response, NextFunction } from 'express';
import { MetaService } from '../service/MetaService.js';
import { CreateTemplateDto, UpdateTemplateDto } from '../dto/index.js';
import { TemplateFilters, TemplateAnalyticsInput, TemplateAnalyticsGranularity } from '../types.js';

let metaService: MetaService;

/**
 * Initialize MetaService with credentials from environment
 */
function ensureInitialized() {
    if (!metaService) {
        const wabaId = process.env.META_WHATSAPP_BUSINESS_ACCOUNT_ID;
        const accessToken = process.env.META_WHATSAPP_ACCESS_TOKEN;
        const phoneNumberId = process.env.META_WHATSAPP_BUSINESS_PHONE_ID;

        if (!wabaId || !accessToken || !phoneNumberId) {
            throw new Error(
                'WABA_ID, META_ACCESS_TOKEN, and META_WHATSAPP_BUSINESS_PHONE_ID must be set in environment variables'
            );
        }

        metaService = new MetaService(wabaId, accessToken, phoneNumberId);
    }
}

/**
 * GET /api/v1/templates
 * Get all WhatsApp templates with optional filtering
 */
export async function getAllTemplates(
    req: Request,
    res: Response,
    next: NextFunction
) {
    ensureInitialized();
    try {
        const filters: TemplateFilters = {
            status: req.query.status as TemplateFilters['status'],
            category: req.query.category as TemplateFilters['category'],
            language: req.query.language as string,
            limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
            after: req.query.after as string,
            before: req.query.before as string,
        };

        const result = await metaService.getAllTemplates(filters);

        res.json({
            success: true,
            data: {
                templates: result.data,
                paging: result.paging,
            },
        });
    } catch (error) {
        next(error);
    }
}

/**
 * GET /api/v1/templates/:id
 * Get a specific template by ID
 */
export async function getTemplateById(
    req: Request,
    res: Response,
    next: NextFunction
) {
    ensureInitialized();
    try {
        const template = await metaService.getTemplateById(req.params.id);

        res.json({
            success: true,
            data: {
                template,
            },
        });
    } catch (error) {
        next(error);
    }
}

/**
 * GET /api/v1/templates/name/:name
 * Get a template by name and optional language
 */
export async function getTemplateByName(
    req: Request,
    res: Response,
    next: NextFunction
) {
    ensureInitialized();
    try {
        const language = req.query.language as string | undefined;
        const template = await metaService.getTemplateByName(req.params.name, language);

        if (!template) {
            return res.status(404).json({
                success: false,
                message: 'Template not found',
            });
        }

        res.json({
            success: true,
            data: {
                template,
            },
        });
    } catch (error) {
        next(error);
    }
}

/**
 * POST /api/v1/templates
 * Create a new WhatsApp template
 */
export async function createTemplate(
    req: Request,
    res: Response,
    next: NextFunction
) {
    ensureInitialized();
    try {
        const dto: CreateTemplateDto = req.body;
        const template = await metaService.createTemplate(dto);

        res.status(201).json({
            success: true,
            data: {
                template,
            },
            message: 'Template created successfully',
        });
    } catch (error) {
        next(error);
    }
}

/**
 * PUT /api/v1/templates/:id
 * Update an existing template
 */
export async function updateTemplate(
    req: Request,
    res: Response,
    next: NextFunction
) {
    ensureInitialized();
    try {
        const dto: UpdateTemplateDto = req.body;
        const template = await metaService.updateTemplate(req.params.id, dto);

        res.json({
            success: true,
            data: {
                template,
            },
            message: 'Template updated successfully',
        });
    } catch (error) {
        next(error);
    }
}

/**
 * DELETE /api/v1/templates/:name
 * Delete a template by name
 */
export async function deleteTemplate(
    req: Request,
    res: Response,
    next: NextFunction
) {
    ensureInitialized();
    try {
        await metaService.deleteTemplate(req.params.name);

        res.json({
            success: true,
            message: 'Template deleted successfully',
        });
    } catch (error) {
        next(error);
    }
}

/**
 * GET /api/v1/templates/check-name/:name
 * Check if template name is available
 */
export async function checkTemplateNameAvailability(
    req: Request,
    res: Response,
    next: NextFunction
) {
    ensureInitialized();
    try {
        const language = req.query.language as string | undefined;
        const available = await metaService.isTemplateNameAvailable(
            req.params.name,
            language
        );

        res.json({
            success: true,
            data: {
                name: req.params.name,
                language,
                available,
            },
        });
    } catch (error) {
        next(error);
    }
}

/**
 * GET /api/v1/templates/stats/count
 * Get total templates count
 */
export async function getTemplatesCount(
    req: Request,
    res: Response,
    next: NextFunction
) {
    ensureInitialized();
    try {
        const filters: TemplateFilters = {
            status: req.query.status as TemplateFilters['status'],
            category: req.query.category as TemplateFilters['category'],
            language: req.query.language as string,
        };

        const count = await metaService.getTemplatesCount(filters);

        res.json({
            success: true,
            data: {
                count,
            },
        });
    } catch (error) {
        next(error);
    }
}

/**
 * GET /api/v1/templates/analytics/overview
 * Get analytics for the account (all templates)
 */
export async function getAnalytics(
    req: Request,
    res: Response,
    next: NextFunction
) {
    ensureInitialized();
    try {
        const start = req.query.start ? parseInt(req.query.start as string) : undefined;
        const end = req.query.end ? parseInt(req.query.end as string) : undefined;
        const granularity = req.query.granularity as TemplateAnalyticsGranularity || 'DAY';
        const metricTypes = req.query.metric_types ? (req.query.metric_types as string).split(',') : undefined;

        if (!start || !end) {
            return res.status(400).json({
                success: false,
                message: 'Start and end timestamps are required',
            });
        }

        const input: TemplateAnalyticsInput = {
            start,
            end,
            granularity,
            metricTypes: metricTypes as any,
        };

        const result = await metaService.getTemplateAnalytics(input);

        res.json({
            success: true,
            data: result,
        });
    } catch (error) {
        next(error);
    }
}

/**
 * GET /api/v1/templates/:id/analytics
 * Get analytics for a specific template
 */
export async function getTemplateAnalytics(
    req: Request,
    res: Response,
    next: NextFunction
) {
    ensureInitialized();
    try {
        const templateId = req.params.id;
        const start = req.query.start ? parseInt(req.query.start as string) : undefined;
        const end = req.query.end ? parseInt(req.query.end as string) : undefined;
        const granularity = req.query.granularity as TemplateAnalyticsGranularity || 'DAY';
        const metricTypes = req.query.metric_types ? (req.query.metric_types as string).split(',') : undefined;

        if (!start || !end) {
            return res.status(400).json({
                success: false,
                message: 'Start and end timestamps are required',
            });
        }

        const input: TemplateAnalyticsInput = {
            start,
            end,
            granularity,
            templateIds: [templateId],
            metricTypes: metricTypes as any,
        };

        const result = await metaService.getTemplateAnalytics(input);

        res.json({
            success: true,
            data: result,
        });
    } catch (error) {
        next(error);
    }
}
