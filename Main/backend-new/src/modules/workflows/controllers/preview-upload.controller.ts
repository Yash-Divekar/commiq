/**
 * Preview Upload Controller
 * =========================
 * Saves workflow preview images to frontend's public folder
 */

import type { Request, Response } from 'express';
import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';

// Save to frontend's public folder so Next.js can serve it directly
// Assumes backend and frontend are sibling directories in the same parent folder
const FRONTEND_PUBLIC = path.resolve(process.cwd(), '..', 'commiq-frontend', 'public', 'localBucket');

interface UploadPreviewBody {
    workflowId: string;
    imageData: string;
    treeDepth?: number;
}

export const previewUploadController = {
    async uploadPreview(req: Request, res: Response) {
        try {
            const { workflowId, imageData, treeDepth } = req.body as UploadPreviewBody;

            if (!workflowId || !imageData) {
                return res.status(400).json({
                    success: false,
                    error: 'workflowId and imageData are required',
                });
            }

            if (!imageData.startsWith('data:image/')) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid image data format',
                });
            }

            // Ensure directory exists
            if (!existsSync(FRONTEND_PUBLIC)) {
                await mkdir(FRONTEND_PUBLIC, { recursive: true });
            }

            // Parse base64
            const matches = imageData.match(/^data:image\/(\w+);base64,(.+)$/);
            if (!matches) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid base64 image format',
                });
            }

            const [, ext, base64Data] = matches;
            const fileName = `${workflowId}_${Date.now()}.${ext}`;
            const filePath = path.join(FRONTEND_PUBLIC, fileName);

            // Save file
            const buffer = Buffer.from(base64Data!, 'base64');
            await writeFile(filePath, buffer);

            // Return URL that frontend can use directly
            const relativeUrl = `/localBucket/${fileName}`;

            console.log(`[PreviewUpload] Saved: ${relativeUrl}`);

            return res.status(200).json({
                success: true,
                data: {
                    previewImageUrl: relativeUrl,
                    treeDepth: treeDepth || 1,
                },
            });
        } catch (error) {
            console.error('[PreviewUpload] Error:', error);
            return res.status(500).json({
                success: false,
                error: 'Failed to upload preview image',
            });
        }
    },
};
