/**
 * WhatsApp Phone Number Setup Controller
 * =======================================
 * Admin endpoint to register WhatsApp phone numbers
 */

import type { Request, Response, NextFunction } from 'express';
import prisma from '../../../lib/prisma.js';

export class PhoneNumberSetupController {
    /**
     * Register a new WhatsApp phone number
     * POST /api/whatsapp/phone-numbers
     */
    async registerPhoneNumber(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { organisationId, phoneNumberId, phoneNumber, displayName, businessAccountId, accessToken } = req.body;

            if (!organisationId || !phoneNumberId || !phoneNumber || !businessAccountId || !accessToken) {
                res.status(400).json({
                    error: 'Missing required fields',
                    required: ['organisationId', 'phoneNumberId', 'phoneNumber', 'businessAccountId', 'accessToken'],
                });
                return;
            }

            // Check if already exists
            const existing = await prisma.whatsAppPhoneNumber.findFirst({
                where: { phoneNumberId },
            });

            if (existing) {
                res.status(409).json({
                    error: 'Phone number already registered',
                    id: existing.id,
                });
                return;
            }

            // Create the phone number record
            const record = await prisma.whatsAppPhoneNumber.create({
                data: {
                    organisationId,
                    phoneNumberId,
                    phoneNumber,
                    displayName,
                    businessAccountId,
                    accessToken, // Should be encrypted in production
                    isActive: true,
                    isVerified: true,
                },
            });

            console.log(`[Setup] Registered WhatsApp phone number: ${phoneNumber} (${phoneNumberId})`);

            res.status(201).json({
                success: true,
                id: record.id,
                phoneNumberId: record.phoneNumberId,
                phoneNumber: record.phoneNumber,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * List registered phone numbers for an organisation
     * GET /api/whatsapp/phone-numbers
     */
    async listPhoneNumbers(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const organisationId = req.query.organisationId as string;

            const phoneNumbers = await prisma.whatsAppPhoneNumber.findMany({
                where: organisationId ? { organisationId } : {},
                select: {
                    id: true,
                    phoneNumberId: true,
                    phoneNumber: true,
                    displayName: true,
                    isActive: true,
                    isVerified: true,
                    createdAt: true,
                },
            });

            res.json({ phoneNumbers });
        } catch (error) {
            next(error);
        }
    }
}

export const phoneNumberSetupController = new PhoneNumberSetupController();
