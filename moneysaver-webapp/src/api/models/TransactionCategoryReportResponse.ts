/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CurrencyResponse } from './CurrencyResponse';
import type { TransactionCategoryReportItemResponse } from './TransactionCategoryReportItemResponse';
import type { TransactionType } from './TransactionType';
/**
 * Represents an aggregated financial report of transactions grouped by category
 * for a specified time range and transaction type.
 */
export type TransactionCategoryReportResponse = {
    /**
     * The collection of aggregated report items, each representing a single transaction category.
     */
    items?: Array<TransactionCategoryReportItemResponse> | null;
    /**
     * The total monetary amount of all transactions included in the report.
     */
    totalAmount?: number;
    commonCurrency?: CurrencyResponse;
    /**
     * The start date (inclusive) of the reporting period.
     */
    fromDate?: string;
    /**
     * The end date (inclusive) of the reporting period.
     */
    toDate?: string;
    type?: TransactionType;
};

