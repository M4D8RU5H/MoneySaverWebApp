/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TrendGranularity } from './TrendGranularity';
import type { TrendPointResponse } from './TrendPointResponse';
/**
 * Represents the aggregated cash flow trends over a specified reporting period.
 */
export type CashFlowTrendsReportResponse = {
    /**
     * The sequence of trend points representing aggregated income and expense.
     * Each point corresponds to a day, week, or month depending on MoneySaver.Contracts.Reports.CashFlowTrends.CashFlowTrendsReportResponse.Granularity.
     */
    points?: Array<TrendPointResponse> | null;
    /**
     * The total income over the reporting period.
     */
    totalIncome?: number;
    /**
     * The total expenses over the reporting period.
     */
    totalExpense?: number;
    /**
     * The net cash flow (TotalIncome - TotalExpense) over the reporting period.
     */
    totalNet?: number;
    /**
     * The start date (inclusive) of the reporting period.
     */
    fromDate?: string;
    /**
     * The end date (inclusive) of the reporting period.
     */
    toDate?: string;
    granularity?: TrendGranularity;
};

