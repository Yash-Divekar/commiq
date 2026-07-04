/**
 * Validate Request Middleware
 * ===========================
 * Zod validation middleware for Express
 */

import type { Request, Response, NextFunction } from 'express';
import type { ZodSchema } from 'zod';

interface ValidationSchemas {
    body?: ZodSchema;
    query?: ZodSchema;
    params?: ZodSchema;
}

// Extend Express Request to include validated data
declare global {
    namespace Express {
        interface Request {
            validated?: {
                body?: any;
                query?: any;
                params?: any;
            };
        }
    }
}

export function validateRequest(schemas: ValidationSchemas) {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            // Initialize validated object
            req.validated = {};

            if (schemas.body) {
                const parsed = await schemas.body.parseAsync(req.body);
                req.body = parsed;
            }
            if (schemas.query) {
                // Parse query but store in validated object 
                // (req.query is read-only in newer Node versions)
                const parsed = await schemas.query.parseAsync(req.query);
                req.validated.query = parsed;
                // Also assign back to req for backwards compatibility
                Object.assign(req.query, parsed);
            }
            if (schemas.params) {
                const parsed = await schemas.params.parseAsync(req.params);
                req.validated.params = parsed;
                Object.assign(req.params, parsed);
            }
            next();
        } catch (error: any) {
            res.status(400).json({
                success: false,
                error: 'Validation failed',
                details: error.errors || error.message,
            });
        }
    };
}
