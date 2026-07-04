/**
 * WhatsApp Supported Languages
 * =============================
 * Helper functions for language data.
 * Data loaded from JSON for maintainability.
 */

import languagesData from './data/languages.json';

export interface Language {
    code: string;
    name: string;
    nativeName: string;
}

export const WHATSAPP_LANGUAGES: Language[] = languagesData as Language[];

export function getLanguageByCode(code: string): Language | undefined {
    return WHATSAPP_LANGUAGES.find((lang) => lang.code === code);
}

export function getLanguageName(code: string): string {
    return getLanguageByCode(code)?.name ?? code;
}

export function getLanguageFlag(code?: string): string {
    if (!code) return '🌐';
    return WHATSAPP_LANGUAGES.some((l) => l.code === code) ? '🌐' : '🌐';
}
