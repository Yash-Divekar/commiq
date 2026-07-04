import { Request, Response, NextFunction } from 'express';
import { CampaignService } from '../service/CampaignService.js';

const campaignService = new CampaignService();

export async function handleCampaign(req: Request, res: Response, next: NextFunction) {
    try {
        console.log(req.body)
        const { campaignName, templateName, csvData, variableMapping, mediaHeader } = req.body;

        if (!campaignName || !templateName || !csvData || !Array.isArray(csvData) || !variableMapping) {
            return res.status(400).json({
                success: false,
                message: 'Invalid payload. Required: campaignName, templateName, csvData (array), variableMapping (object)'
            });
        }

        const result = await campaignService.executeCampaign(
            campaignName,
            templateName,
            csvData,
            variableMapping,
            mediaHeader
        );

        res.json(result);
    } catch (error) {
        next(error);
    }
}
