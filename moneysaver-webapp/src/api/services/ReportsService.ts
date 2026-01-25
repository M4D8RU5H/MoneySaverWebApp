/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CashFlowReportResponse } from '../models/CashFlowReportResponse';
import type { CashFlowTrendsReportResponse } from '../models/CashFlowTrendsReportResponse';
import type { TransactionCategoryReportResponse } from '../models/TransactionCategoryReportResponse';
import type { TransactionType } from '../models/TransactionType';
import type { TrendGranularity } from '../models/TrendGranularity';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ReportsService {
    /**
     * Retrieves total income vs total expenses summary for a specific period.
     * @param fromDate Inclusive start date of the reporting period.
     * @param toDate Inclusive end date of the reporting period.
     * @returns CashFlowReportResponse Cash flow report generated successfully.
     * @throws ApiError
     */
    public static getApiUsersMeReportsCashFlow(
        fromDate?: string,
        toDate?: string,
    ): CancelablePromise<CashFlowReportResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/me/reports/cash-flow',
            query: {
                'fromDate': fromDate,
                'toDate': toDate,
            },
            errors: {
                400: `Invalid date range format.`,
                401: `Unauthorized access.`,
            },
        });
    }
    /**
     * Retrieves trends for income and expenses over time (e.g., grouped by month).
     * @param fromDate Inclusive start date of the reporting period.
     * When not specified, no lower date boundary is applied.
     * @param toDate Inclusive end date of the reporting period.
     * When not specified, the current date is used.
     * @param granularity Determines the time interval over which the cash flow trend is aggregated.
     * @returns CashFlowTrendsReportResponse Trends report generated successfully.
     * @throws ApiError
     */
    public static getApiUsersMeReportsCashFlowTrends(
        fromDate?: string,
        toDate?: string,
        granularity?: TrendGranularity,
    ): CancelablePromise<CashFlowTrendsReportResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/me/reports/cash-flow-trends',
            query: {
                'fromDate': fromDate,
                'toDate': toDate,
                'granularity': granularity,
            },
            errors: {
                400: `Invalid grouping or range parameters.`,
                401: `Unauthorized access.`,
            },
        });
    }
    /**
     * Retrieves a distribution report of transactions by categories.
     * @param type Transaction type (Income/Expense).
     * @param fromDate Inclusive start date of the reporting period.
     * @param toDate Inclusive end date of the reporting period.
     * @returns TransactionCategoryReportResponse Category report generated successfully.
     * @throws ApiError
     */
    public static getApiUsersMeReportsTransactionCategories(
        type: TransactionType,
        fromDate?: string,
        toDate?: string,
    ): CancelablePromise<TransactionCategoryReportResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/me/reports/transaction-categories/{type}',
            path: {
                'type': type,
            },
            query: {
                'fromDate': fromDate,
                'toDate': toDate,
            },
            errors: {
                400: `Unsupported transaction type or invalid dates.`,
                401: `Unauthorized access.`,
            },
        });
    }
}
