/**
 * Interactive Message Validator
 * =============================
 * Validates interactive messages (reply buttons, lists, CTA)
 * per Meta WhatsApp Cloud API specifications
 */

import type { ValidatorContext, ValidatorFunction } from '../validationTypes';
import type { ValidationDetail } from '../../../_lib/types';

// Meta WhatsApp API limits
const LIMITS = {
    body: 1024,
    header: 60,
    footer: 60,
    replyButtons: {
        max: 3,
        titleLength: 20,
    },
    list: {
        maxSections: 10,
        maxRowsTotal: 10,
        buttonLength: 20,
        sectionTitleLength: 24,
        rowTitleLength: 24,
        rowDescLength: 72,
    },
};

export const interactiveValidator: ValidatorFunction = ({ node }) => {
    const errors: ValidationDetail[] = [];

    if (node.type !== 'interactive') return errors;

    // Body is required for interactive messages
    if (!node.body_data?.trim()) {
        errors.push({
            field: 'body_data',
            message: 'Interactive message must have body text',
            code: 'INTERACTIVE_BODY_REQUIRED',
        });
    }

    // Body length
    if (node.body_data && node.body_data.length > LIMITS.body) {
        errors.push({
            field: 'body_data',
            message: `Interactive body exceeds ${LIMITS.body} character limit`,
            code: 'INTERACTIVE_BODY_TOO_LONG',
        });
    }

    // Header validation
    if (node.header_type && node.header_type !== 'none') {
        if (node.header_type === 'text') {
            if (!node.header_data?.trim()) {
                errors.push({
                    field: 'header_data',
                    message: 'Text header requires header text',
                    code: 'HEADER_TEXT_REQUIRED',
                });
            }
            if (node.header_data && node.header_data.length > LIMITS.header) {
                errors.push({
                    field: 'header_data',
                    message: `Header text exceeds ${LIMITS.header} character limit`,
                    code: 'HEADER_TEXT_TOO_LONG',
                });
            }
        }

        if (['image', 'video', 'document'].includes(node.header_type) && !node.header_data?.trim()) {
            errors.push({
                field: 'header_data',
                message: `${node.header_type} header requires media URL`,
                code: 'HEADER_MEDIA_REQUIRED',
            });
        }
    }

    // Footer validation
    if (node.footer_data && node.footer_data.length > LIMITS.footer) {
        errors.push({
            field: 'footer_data',
            message: `Footer text exceeds ${LIMITS.footer} character limit`,
            code: 'FOOTER_TOO_LONG',
        });
    }

    // Reply buttons validation
    if (node.subtype === 'reply' && node.extra_meta?.buttons) {
        const buttons = Array.isArray(node.extra_meta.buttons) ? node.extra_meta.buttons : [];

        if (buttons.length > LIMITS.replyButtons.max) {
            errors.push({
                field: 'buttons',
                message: `Reply buttons cannot exceed ${LIMITS.replyButtons.max} buttons`,
                code: 'TOO_MANY_BUTTONS',
            });
        }

        buttons.forEach((btn: any, index: number) => {
            if (!btn.title?.trim()) {
                errors.push({
                    field: `buttons.${index}`,
                    message: `Button ${index + 1} must have a title`,
                    code: 'BUTTON_TITLE_REQUIRED',
                });
            }
            if (btn.title && btn.title.length > LIMITS.replyButtons.titleLength) {
                errors.push({
                    field: `buttons.${index}`,
                    message: `Button ${index + 1} title exceeds ${LIMITS.replyButtons.titleLength} characters`,
                    code: 'BUTTON_TITLE_TOO_LONG',
                });
            }
        });
    }

    // List validation
    if (node.subtype === 'list' && node.extra_meta?.sections) {
        const sections = Array.isArray(node.extra_meta.sections) ? node.extra_meta.sections : [];
        let totalRows = 0;

        if (sections.length > LIMITS.list.maxSections) {
            errors.push({
                field: 'sections',
                message: `List cannot exceed ${LIMITS.list.maxSections} sections`,
                code: 'TOO_MANY_SECTIONS',
            });
        }

        sections.forEach((section: any, sIndex: number) => {
            if (section.title && section.title.length > LIMITS.list.sectionTitleLength) {
                errors.push({
                    field: `sections.${sIndex}.title`,
                    message: `Section ${sIndex + 1} title exceeds ${LIMITS.list.sectionTitleLength} characters`,
                    code: 'SECTION_TITLE_TOO_LONG',
                });
            }

            if (section.rows) {
                totalRows += section.rows.length;
                section.rows.forEach((row: any, rIndex: number) => {
                    if (row.title && row.title.length > LIMITS.list.rowTitleLength) {
                        errors.push({
                            field: `sections.${sIndex}.rows.${rIndex}.title`,
                            message: `Row title exceeds ${LIMITS.list.rowTitleLength} characters`,
                            code: 'ROW_TITLE_TOO_LONG',
                        });
                    }
                    if (row.description && row.description.length > LIMITS.list.rowDescLength) {
                        errors.push({
                            field: `sections.${sIndex}.rows.${rIndex}.description`,
                            message: `Row description exceeds ${LIMITS.list.rowDescLength} characters`,
                            code: 'ROW_DESC_TOO_LONG',
                        });
                    }
                });
            }
        });

        if (totalRows > LIMITS.list.maxRowsTotal) {
            errors.push({
                field: 'list',
                message: `List items cannot exceed ${LIMITS.list.maxRowsTotal} total rows`,
                code: 'TOO_MANY_LIST_ITEMS',
            });
        }

        // List button text validation
        if (node.extra_meta.button_text && node.extra_meta.button_text.length > LIMITS.list.buttonLength) {
            errors.push({
                field: 'button_text',
                message: `List button text exceeds ${LIMITS.list.buttonLength} characters`,
                code: 'LIST_BUTTON_TOO_LONG',
            });
        }
    }

    return errors;
};
