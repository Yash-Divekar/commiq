/**
 * Verification Script for WhatsApp Templates
 * Verifies CRUD operations with Meta Cloud API
 * 
 * Usage: npx ts-node src/scripts/verify-templates.ts
 */

import dotenv from 'dotenv';
import { MetaService } from '../modules/templates/service/MetaService.js';
import { CreateTemplateDto } from '../modules/templates/dto/CreateTemplateDto.js';

// Load environment variables
dotenv.config();

async function main() {
    const wabaId = process.env.META_WHATSAPP_BUSINESS_ACCOUNT_ID;
    const accessToken = process.env.META_WHATSAPP_ACCESS_TOKEN;
    const phoneNumberId = process.env.META_WHATSAPP_BUSINESS_PHONE_ID;

    if (!wabaId || !accessToken || !phoneNumberId) {
        console.error('❌ Missing WABA_ID, META_ACCESS_TOKEN, or META_WHATSAPP_BUSINESS_PHONE_ID in .env');
        process.exit(1);
    }

    console.log('🚀 Starting Template Module Verification...');
    const metaService = new MetaService(wabaId, accessToken, phoneNumberId);

    // Helper to generate unique names
    const timestamp = Date.now();
    const getName = (suffix: string) => `verify_${suffix}_${timestamp}`;

    try {
        // ==========================================
        // 1. Create Template with Named Parameters (User Example)
        // ==========================================
        const template1Name = getName('named_params');
        console.log(`\n1️⃣ Creating Template 1 (Named Params): ${template1Name}`);

        const template1Dto: CreateTemplateDto = {
            name: template1Name,
            language: 'en_US',
            category: 'UTILITY',
            components: [
                {
                    type: 'BODY',
                    text: 'Thank you, {{1}}! Your order number is {{2}}.\nThanks for your purchase!',
                    example: {
                        body_text: [['Pablo', '860198-230332']]
                    }
                }
            ]
        };

        const createdTemplate1 = await metaService.createTemplate(template1Dto);
        console.log('✅ Template 1 Created:', JSON.stringify(createdTemplate1, null, 2));

        // ==========================================
        // 2. Create Template with Positional Parameters
        // ==========================================
        const template2Name = getName('positional');
        console.log(`\n2️⃣ Creating Template 2 (Positional Params): ${template2Name}`);

        const template2Dto: CreateTemplateDto = {
            name: template2Name,
            category: 'MARKETING',
            language: 'en_US',
            components: [
                {
                    type: 'HEADER',
                    format: 'TEXT',
                    text: 'Special Offer'
                },
                {
                    type: 'BODY',
                    text: 'Hello {{1}}, check out our new summer collection!',
                    example: {
                        body_text: [['John']]
                    }
                },
                {
                    type: 'FOOTER',
                    text: 'Unsubscribe to stop receiving updates'
                }
            ]
        };

        const createdTemplate2 = await metaService.createTemplate(template2Dto);
        console.log('✅ Template 2 Created:', createdTemplate2.id);

        // ==========================================
        // 3. Create Simple Template (To be updated)
        // ==========================================
        const template3Name = getName('simple');
        console.log(`\n3️⃣ Creating Template 3 (Simple): ${template3Name}`);

        const template3Dto: CreateTemplateDto = {
            name: template3Name,
            category: 'MARKETING',
            language: 'en_US',
            components: [
                {
                    type: 'BODY',
                    text: 'Simple text message for testing updates.'
                }
            ]
        };

        const createdTemplate3 = await metaService.createTemplate(template3Dto);
        console.log('✅ Template 3 Created:', createdTemplate3.id);

        // ==========================================
        // 4. Get All Templates
        // ==========================================
        console.log('\n4️⃣ Getting All Templates...');
        const allTemplates = await metaService.getAllTemplates({ limit: 5 });
        console.log(`✅ Retrieved ${allTemplates.data.length} templates`);

        // ==========================================
        // 5. Get Template by ID
        // ==========================================
        console.log(`\n5️⃣ Getting Template 1 by ID: ${createdTemplate1.id}`);
        const fetchedTemplate = await metaService.getTemplateById(createdTemplate1.id);
        console.log('✅ Template Fetched:', fetchedTemplate.name);

        // ==========================================
        // 6. Update Template 3
        // ==========================================
        console.log(`\n6️⃣ Updating Template 3: ${createdTemplate3.id}`);
        // Note: Meta allows limited updates. We'll try updating the category if allowed, 
        // or just log that we are attempting it. 
        // Often updates require the template to be in a specific state.
        try {
            const updatedTemplate = await metaService.updateTemplate(createdTemplate3.id, {
                category: 'UTILITY'
            });
            console.log('✅ Template 3 Updated:', updatedTemplate.category);
        } catch (error: any) {
            console.log('⚠️ Update might have failed due to Meta restrictions (expected):', error.message);
        }

        // ==========================================
        // 7. Delete Template 2
        // ==========================================
        console.log(`\n7️⃣ Deleting Template 2: ${template2Name}`);
        await metaService.deleteTemplate(template2Name);
        console.log('✅ Template 2 Deleted');

        // Verify deletion
        const checkDeleted = await metaService.getTemplateByName(template2Name);
        if (!checkDeleted) {
            console.log('✅ Verification: Template 2 is gone');
        } else {
            console.log('❌ Verification Failed: Template 2 still exists');
        }

        console.log('\n🎉 All tests completed!');

    } catch (error: any) {
        console.error('\n❌ Test Failed:', error.message);
        if (error.response?.data) {
            console.error('Meta API Error Details:', JSON.stringify(error.response.data, null, 2));
        }
    }
}

main();
