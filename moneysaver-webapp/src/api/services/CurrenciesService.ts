/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CurrencyListItemResponse } from '../models/CurrencyListItemResponse';
import type { CurrencyListResponse } from '../models/CurrencyListResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CurrenciesService {
    /**
     * Retrieves a list of all supported currencies in the system.
     * @returns CurrencyListResponse Returns the list of currencies.
     * @throws ApiError
     */
    public static getApiCurrencies(): CancelablePromise<CurrencyListResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/currencies',
        });
    }
    /**
     * Retrieves details for a specific currency by its ISO code (e.g., USD, EUR).
     * @param code The three-letter ISO currency code.
     * @returns CurrencyListItemResponse Returns the requested currency details.
     * @throws ApiError
     */
    public static getApiCurrencies1(
        code: string,
    ): CancelablePromise<CurrencyListItemResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/currencies/{code}',
            path: {
                'code': code,
            },
            errors: {
                404: `If the currency code is not supported.`,
            },
        });
    }
}
