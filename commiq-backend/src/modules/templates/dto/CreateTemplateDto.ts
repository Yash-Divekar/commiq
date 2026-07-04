/**
 * Create Template DTO (Data Transfer Object)
 * Defines the shape of data for creating a WhatsApp template via Meta Cloud API
 */

import { TemplateCategory, TemplateComponent } from '../types.js';

export interface CreateTemplateDto {
    /**
     * Template name - Must be lowercase, no spaces, underscores allowed
     * Example: 'welcome_message', 'order_confirmation'
     */
    name: string;

    /**
     * Template category
     */
    category: TemplateCategory;

    /**
     * Language code (e.g., 'en_US', 'en', 'es', 'fr')
     */
    language: string;

    /**
     * Template components (header, body, footer, buttons)
     */
    components: TemplateComponent[];
}
