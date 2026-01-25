/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BudgetStatus } from './BudgetStatus';
import type { CurrencyResponse } from './CurrencyResponse';
/**
 * Represents a summary of a budget for list-view displays, including spending progress.
 */
export type BudgetListItemResponse = {
    budgetId?: string | null;
    name?: string | null;
    limit?: number;
    spentAmount?: number;
    remainingAmount?: number;
    spentPercentage?: number;
    currency?: CurrencyResponse;
    startDate?: string;
    endDate?: string;
    iconUrl?: string | null;
    colorHex?: string | null;
    status?: BudgetStatus;
};

