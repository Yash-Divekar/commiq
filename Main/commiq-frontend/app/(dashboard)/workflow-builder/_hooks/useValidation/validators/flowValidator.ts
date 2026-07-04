/**
 * Flow Message Validator
 * ======================
 * Validates WhatsApp Flow message type
 */

import type { ValidatorContext, ValidatorFunction } from '../validationTypes';
import type { ValidationDetail } from '../../../_lib/types';

const VALID_FLOW_ACTIONS = ['navigate', 'data_exchange'];

export const flowValidator: ValidatorFunction = ({ node }) => {
    const errors: ValidationDetail[] = [];

    if (node.type !== 'flow') return errors;

    // Flow ID is required
    if (!node.extra_meta?.flow_id?.trim()) {
        errors.push({
            field: 'flow_id',
            message: 'Flow message requires a Flow ID',
            code: 'FLOW_ID_REQUIRED',
        });
    }

    // Flow action is required
    if (!node.extra_meta?.flow_action) {
        errors.push({
            field: 'flow_action',
            message: 'Flow message requires an action type',
            code: 'FLOW_ACTION_REQUIRED',
        });
    } else if (!VALID_FLOW_ACTIONS.includes(node.extra_meta.flow_action)) {
        errors.push({
            field: 'flow_action',
            message: 'Invalid flow action type',
            code: 'FLOW_ACTION_INVALID',
        });
    }

    return errors;
};
