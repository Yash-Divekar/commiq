/**
 * Update Template DTO (Data Transfer Object)
 * Defines the shape of data for updating a WhatsApp template via Meta Cloud API
 */

import { TemplateCategory, TemplateComponent } from '../types.js';

export interface UpdateTemplateDto {
    /**
     * Updated template category (optional)
     */
    category?: TemplateCategory;

    /**
     * Updated template components (optional)
     */
    components?: TemplateComponent[];
}
