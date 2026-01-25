/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CurrencyResponse } from './CurrencyResponse';
import type { TransactionListItemResponse } from './TransactionListItemResponse';
/**
 * Paginated collection of transactions including financial aggregates and navigation metadata.
 * Optimized for high-performance list rendering and financial overview.
 */
export type PagedTransactionsResponse = {
    /**
     * List of transaction records for the current page.
     * Refer to MoneySaver.Contracts.Transactions.Responses.TransactionListItemResponse for item details.
     */
    transactions?: Array<TransactionListItemResponse> | null;
    /**
     * The cumulative sum of all filtered transactions, normalized to the common currency.
     * This value is calculated server-side to ensure precision.
     */
    totalAmountInCommonCurrency?: number;
    commonCurrency?: CurrencyResponse;
    /**
     * The current page index (1-based).
     */
    pageNumber?: number;
    /**
     * The number of records per page.
     */
    pageSize?: number;
    /**
     * The total number of records matching the filter criteria across all pages.
     */
    totalCount?: number;
    /**
     * The total number of available pages based on the MoneySaver.Contracts.Transactions.Responses.PagedTransactionsResponse.PageSize.
     */
    totalPages?: number;
    /**
     * Indicates whether a subsequent page of results exists.
     */
    readonly hasNextPage?: boolean;
    /**
     * Indicates whether a preceding page of results exists.
     */
    readonly hasPreviousPage?: boolean;
};

