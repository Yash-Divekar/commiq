import { Router } from 'express';
import { handleCampaign } from '../controller/CampaignController.js';

const router = Router();

router.post('/api/v1/campaigns', handleCampaign);

export default router;
