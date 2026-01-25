/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BudgetListItemResponse } from './BudgetListItemResponse';
import type { CurrencyResponse } from './CurrencyResponse';
/**
 * Represents a collection of budgets with aggregated financial totals in a common currency.
 */
export type BudgetListResponse = {
    budgets?: Array<BudgetListItemResponse> | null;
    totalLimitInCommonCurrency?: number;
    totalSpentAmountInCommonCurrency?: number;
    commonCurrency?: CurrencyResponse;
};

