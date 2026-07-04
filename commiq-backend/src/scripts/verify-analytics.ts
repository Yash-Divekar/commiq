
import { MetaService } from '../modules/templates/service/MetaService.js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '../../.env') });

async function verifyAnalytics() {
    console.log('Verifying Template Analytics...');

    const wabaId = process.env.WHATSAPP_BUSINESS_ACCOUNT_ID;
    const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

    if (!wabaId) console.error('Missing WHATSAPP_BUSINESS_ACCOUNT_ID');
    if (!accessToken) console.error('Missing WHATSAPP_ACCESS_TOKEN');
    if (!phoneNumberId) console.error('Missing WHATSAPP_PHONE_NUMBER_ID');

    if (!wabaId || !accessToken || !phoneNumberId) {
        return;
    }

    const metaService = new MetaService(wabaId, accessToken, phoneNumberId);

    try {
        // Calculate start and end dates (last 30 days)
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - 30);

        console.log(`Fetching analytics from ${start.toISOString()} to ${end.toISOString()}`);

        const analytics = await metaService.getTemplateAnalytics({
            start,
            end,
            granularity: 'DAY',
            // templateIds: ['YOUR_TEMPLATE_ID'], // Optional: Fetch specific template
            metricTypes: ['SENT', 'DELIVERED', 'READ']
        });

        console.log('Analytics Response:', JSON.stringify(analytics, null, 2));

        if (analytics.data && analytics.data.length > 0) {
            console.log('✅ Successfully retrieved analytics data');
        } else {
            console.log('⚠️ Retrieved empty analytics data (might be expected if no traffic)');
        }

    } catch (error: any) {
        console.error('❌ Failed to verify analytics:', error.message);
        if (error.response) {
            console.error('API Error:', JSON.stringify(error.response.data, null, 2));
        }
    }
}

verifyAnalytics();
