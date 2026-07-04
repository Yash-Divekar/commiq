/**
 * WhatsApp Template Domain Types
 * Defines the Template entity and related types for Meta Cloud API
 */

// Template status from Meta API
export type TemplateStatus = 'APPROVED' | 'PENDING' | 'REJECTED' | 'DISABLED' | 'PAUSED';

// Template category from Meta API
export type TemplateCategory =
    | 'AUTHENTICATION'
    | 'MARKETING'
    | 'UTILITY';

/**
 * Analytics Granularity
 */
export type TemplateAnalyticsGranularity = 'HALF_HOUR' | 'DAY' | 'MONTH';

/**
 * Analytics Metrics
 */
export type TemplateAnalyticsMetric = 'SENT' | 'DELIVERED' | 'READ' | 'CLICKED';

// Component types
export type ComponentType = 'HEADER' | 'BODY' | 'FOOTER' | 'BUTTONS';

// Header format types
export type HeaderFormat = 'TEXT' | 'IMAGE' | 'VIDEO' | 'DOCUMENT' | 'LOCATION';

// Button types
export type ButtonType = 'QUICK_REPLY' | 'URL' | 'PHONE_NUMBER';

/**
 * Component structure for template
 */
export interface TemplateComponent {
    type: ComponentType;
    format?: HeaderFormat; // Only for HEADER type
    text?: string; // For TEXT-based components
    example?: {
        header_handle?: string[]; // For media headers
        body_text?: string[][]; // For body variables
    };
    buttons?: TemplateButton[];
}

/**
 * Button structure for templates
 */
export interface TemplateButton {
    type: ButtonType;
    text: string;
    url?: string; // For URL buttons
    phone_number?: string; // For PHONE_NUMBER buttons
}

/**
 * Main Template interface matching Meta API response
 */
export interface WhatsAppTemplate {
    id: string;
    name: string;
    category: TemplateCategory;
    language: string; // Language code (e.g., 'en_US', 'en')
    status: TemplateStatus;
    components: TemplateComponent[];
    rejectedReason?: string;
    quality_score?: {
        score: 'UNKNOWN' | 'RED' | 'YELLOW' | 'GREEN';
    };
    createdAt?: Date;
    updatedAt?: Date;
}

/**
 * Response from Meta API when listing templates
 */
export interface TemplateListResponse {
    data: WhatsAppTemplate[];
    paging?: {
        cursors?: {
            before?: string;
            after?: string;
        };
        next?: string;
        previous?: string;
    };
}

/**
 * Input for creating a new template
 */
export interface CreateTemplateInput {
    name: string;
    category: TemplateCategory;
    language: string;
    components: TemplateComponent[];
}

/**
 * Input for updating an existing template
 */
export interface UpdateTemplateInput {
    category?: TemplateCategory;
    components?: TemplateComponent[];
}

/**
 * Filter options for getting templates
 */
export interface TemplateFilters {
    status?: TemplateStatus;
    category?: TemplateCategory;
    language?: string;
    limit?: number;
    after?: string; // For pagination
    before?: string; // For pagination
}

/**
 * Meta API Error Response
 */
export interface MetaAPIError {
    message: string;
    type: string;
    code: number;
    error_subcode?: number;
    fbtrace_id: string;
}

/**
 * Input for fetching template analytics
 */
export interface TemplateAnalyticsInput {
    start: Date | number; // Date object or timestamp
    end: Date | number;   // Date object or timestamp
    granularity: TemplateAnalyticsGranularity;
    templateIds?: string[];
    metricTypes?: TemplateAnalyticsMetric[];
}

/**
 * Data point for a single metric in analytics response
 */
export interface TemplateAnalyticsDataPoint {
    start: number; // Timestamp
    end: number;   // Timestamp
    value: number;
}

/**
 * Structure for analytics data per template and metric
 */
export interface TemplateMetricData {
    metric: TemplateAnalyticsMetric;
    granularity: TemplateAnalyticsGranularity;
    data_points: TemplateAnalyticsDataPoint[];
}

/**
 * Response structure for template analytics
 */
export interface TemplateAnalyticsResponse {
    data: {
        template_id: string;
        stats: TemplateMetricData[];
    }[];
    paging?: {
        cursors?: {
            before?: string;
            after?: string;
        };
        next?: string;
        previous?: string;
    };
}
