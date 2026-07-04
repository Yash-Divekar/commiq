/**
 * Location Message Validator
 * ==========================
 * Validates location message type per Meta WhatsApp Cloud API
 */

import type { ValidatorContext, ValidatorFunction } from '../validationTypes';
import type { ValidationDetail } from '../../../_lib/types';

export const locationValidator: ValidatorFunction = ({ node }) => {
    const errors: ValidationDetail[] = [];

    if (node.type !== 'location') return errors;

    // Latitude and longitude are required
    const lat = node.extra_meta?.latitude;
    const lng = node.extra_meta?.longitude;

    if (lat === undefined || lat === null) {
        errors.push({
            field: 'latitude',
            message: 'Location message requires latitude',
            code: 'LOCATION_LAT_REQUIRED',
        });
    } else {
        if (isNaN(lat) || lat < -90 || lat > 90) {
            errors.push({
                field: 'latitude',
                message: 'Latitude must be between -90 and 90',
                code: 'INVALID_LATITUDE',
            });
        }
    }

    if (lng === undefined || lng === null) {
        errors.push({
            field: 'longitude',
            message: 'Location message requires longitude',
            code: 'LOCATION_LNG_REQUIRED',
        });
    } else {
        if (isNaN(lng) || lng < -180 || lng > 180) {
            errors.push({
                field: 'longitude',
                message: 'Longitude must be between -180 and 180',
                code: 'INVALID_LONGITUDE',
            });
        }
    }

    return errors;
};

