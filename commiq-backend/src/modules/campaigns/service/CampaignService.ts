import { MetaService } from '../../templates/service/MetaService.js';
import { logger } from '../../../shared/logger/logger.js';
import { fileLogger } from '../../../shared/logger/fileLogger.js';

interface CampaignResult {
    success: boolean;
    total: number;
    sent: number;
    failed: number;
    errors: string[];
}

export class CampaignService {
    private metaService: MetaService;

    constructor() {
        const wabaId = process.env.META_WHATSAPP_BUSINESS_ACCOUNT_ID;
        const accessToken = process.env.META_WHATSAPP_ACCESS_TOKEN;
        const phone_number_id = process.env.META_WHATSAPP_BUSINESS_PHONE_ID;

        if (!wabaId || !accessToken || !phone_number_id) {
            throw new Error(
                'WABA_ID, META_ACCESS_TOKEN and META_PHONE_NUMBER_ID must be set in environment variables'
            );
        }

        this.metaService = new MetaService(wabaId, accessToken, phone_number_id);
    }

    async executeCampaign(
        campaignName: string,
        templateName: string,
        csvData: Record<string, any>[],
        variableMapping: Record<string, string>,
        mediaHeader?: { type: string; value: string; mode?: string }
    ): Promise<CampaignResult> {
        const results: CampaignResult = {
            success: true,
            total: csvData.length,
            sent: 0,
            failed: 0,
            errors: [],
        };

        // Fetch template details first to get language and validate existence
        let templateLanguage = 'en_US'; // Default fallback
        try {
            const template = await this.metaService.getTemplateByName(templateName);
            if (!template) {
                throw new Error(`Template '${templateName}' not found`);
            }
            templateLanguage = template.language;
            logger.info(`Found template '${templateName}' with language '${templateLanguage}'`);
        } catch (error: any) {
            logger.error(`Error fetching template '${templateName}':`, error);
            // If we can't fetch the template, we might abort or try with default. 
            // Given the user wants "correct data and proper api call", aborting is safer if template is invalid.
            // However, getTemplateByName might fail if there are too many templates or network issues.
            // I'll throw to stop the campaign if template is not found.
            throw new Error(`Failed to validate template '${templateName}': ${error.message}`);
        }

        logger.info(`Starting campaign: ${campaignName} using template ${templateName} (${templateLanguage}) with ${csvData.length} recipients`);

        for (const row of csvData) {
            try {
                // 1. Get Phone Number (assuming first key)
                const keys = Object.keys(row);
                if (keys.length === 0) {
                    throw new Error('Empty row data');
                }
                const phoneKey = keys[0];
                let phone = String(row[phoneKey]).replace(/\D/g, ''); // Clean phone number

                if (!phone) {
                    throw new Error(`Invalid phone number in row: ${JSON.stringify(row)}`);
                }

                // Basic phone validation (e.g., length check)
                if (phone.length < 10) {
                    throw new Error(`Phone number too short: ${phone}`);
                }

                // 2. Map Variables
                // variableMapping = { "{{1}}": "Name", "{{2}}": "Order ID" }
                // Meta API expects components parameters in order.
                // Assuming the mapping keys are {{1}}, {{2}} etc. we need to sort them or handle them appropriately.
                // The user request says: "Use variableMapping to find which CSV column corresponds to which template variable"
                // And "Pass the templateName, recipient_phone, and the resolved component parameters (body variables)."

                // We need to construct the components array.
                // Usually body parameters are positional.
                // We need to extract the index from {{1}}, {{2}} to order them correctly if they are not ordered in the map.

                const bodyParams: any[] = [];
                const mappingEntries = Object.entries(variableMapping);

                // Sort by placeholder index to ensure correct order for Meta API
                // Assuming placeholders are like {{1}}, {{2}}
                mappingEntries.sort((a, b) => {
                    const indexA = parseInt(a[0].replace(/\D/g, '')) || 0;
                    const indexB = parseInt(b[0].replace(/\D/g, '')) || 0;
                    return indexA - indexB;
                });

                for (const [placeholder, colName] of mappingEntries) {
                    const value = row[colName];
                    // Sanitize value: ensure it's a string and not undefined/null
                    const sanitizedValue = value !== undefined && value !== null ? String(value) : '';

                    bodyParams.push({
                        type: 'text',
                        text: sanitizedValue
                    });
                }

                const components: any[] = [];

                // Add Header Component if mediaHeader is provided
                if (mediaHeader) {
                    const headerComponent: any = {
                        type: 'header',
                        parameters: []
                    };

                    if (mediaHeader.type === 'IMAGE') {
                        headerComponent.parameters.push({
                            type: 'image',
                            image: {
                                link: mediaHeader.value
                            }
                        });
                    } else if (mediaHeader.type === 'VIDEO') {
                        headerComponent.parameters.push({
                            type: 'video',
                            video: {
                                link: mediaHeader.value
                            }
                        });
                    } else if (mediaHeader.type === 'DOCUMENT') {
                        headerComponent.parameters.push({
                            type: 'document',
                            document: {
                                link: mediaHeader.value
                            }
                        });
                    }

                    components.push(headerComponent);
                }

                if (bodyParams.length > 0) {
                    components.push({
                        type: 'body',
                        parameters: bodyParams
                    });
                }

                // 3. Call MetaService
                const response = await this.metaService.sendTemplate(phone, templateName, templateLanguage, components);

                fileLogger.log(`SENT | Phone: ${phone} | Template: ${templateName} | Status: Success | Response: ${JSON.stringify(response)}`);
                results.sent++;
            } catch (error: any) {
                logger.error(`Failed to send to recipient in campaign ${campaignName} using template ${templateName}:`, error);

                const errorDetails = error.response?.data || error.message;
                fileLogger.log(`FAILED | Phone: ${row[Object.keys(row)[0]] || 'Unknown'} | Template: ${templateName} | Reason: ${error.message} | Details: ${JSON.stringify(errorDetails)}`);

                results.failed++;
                results.errors.push(error.message || 'Unknown error');
            }
        }

        if (results.failed > 0) {
            // If some failed, we still return success: true as the operation completed, 
            // but the summary shows failures. Or maybe success: false if all failed?
            // User request says: "Return a summary of the operation".
            // I'll keep success: true if the process finished, regardless of individual row failures.
        }

        logger.info(`Campaign ${campaignName} completed. Sent: ${results.sent}, Failed: ${results.failed}`);
        return results;
    }
}
