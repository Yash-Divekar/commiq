/**
 * Validators Index
 * ================
 * Exports all validators and composed validator function
 */

export { textValidator } from './textValidator';
export { mediaValidator } from './mediaValidator';
export { interactiveValidator } from './interactiveValidator';
export { locationValidator } from './locationValidator';
export { contactValidator } from './contactValidator';
export { reactionValidator } from './reactionValidator';
export { templateValidator } from './templateValidator';
export { flowValidator } from './flowValidator';
export { actionValidator } from './actionValidator';

import { composeValidators, type ValidatorFunction } from '../validationTypes';
import { textValidator } from './textValidator';
import { mediaValidator } from './mediaValidator';
import { interactiveValidator } from './interactiveValidator';
import { locationValidator } from './locationValidator';
import { contactValidator } from './contactValidator';
import { reactionValidator } from './reactionValidator';
import { templateValidator } from './templateValidator';
import { flowValidator } from './flowValidator';
import { actionValidator } from './actionValidator';

/**
 * All validators composed into single function
 */
export const allValidators: ValidatorFunction = composeValidators(
    textValidator,
    mediaValidator,
    interactiveValidator,
    locationValidator,
    contactValidator,
    reactionValidator,
    templateValidator,
    flowValidator,
    actionValidator
);
