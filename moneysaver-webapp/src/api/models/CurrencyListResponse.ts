/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CurrencyListItemResponse } from './CurrencyListItemResponse';
/**
 * Contains a collection of available currencies supported by the system.
 */
export type CurrencyListResponse = {
    /**
     * A read-only list of currencies available for selection.
     * Each item provides basic currency information (MoneySaver.Contracts.Currencies.CurrencyListItemResponse).
     */
    currencies?: Array<CurrencyListItemResponse> | null;
};

