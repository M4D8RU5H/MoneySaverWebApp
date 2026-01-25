/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CurrencySymbolPosition } from './CurrencySymbolPosition';
/**
 * Detailed currency information returned by the API, including formatting rules.
 */
export type CurrencyResponse = {
    /**
     * The ISO 4217 three-letter currency code.
     */
    code?: string | null;
    /**
     * The graphical symbol of the currency.
     */
    symbol?: string | null;
    symbolPosition?: CurrencySymbolPosition;
    /**
     * The full human-readable name or description of the currency.
     */
    description?: string | null;
};

