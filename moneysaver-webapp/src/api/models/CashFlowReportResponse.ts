/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Represents a cash flow summary report for a specified time period.
 */
export type CashFlowReportResponse = {
    /**
     * The total amount of all income transactions within the reporting period.
     */
    totalIncome?: number;
    /**
     * The total amount of all expense transactions within the reporting period.
     */
    totalExpense?: number;
    /**
     * The net cash flow calculated as total income minus total expense.
     */
    netCashFlow?: number;
    /**
     * The start date (inclusive) of the reporting period.
     */
    fromDate?: string;
    /**
     * The end date (inclusive) of the reporting period.
     */
    toDate?: string;
};

