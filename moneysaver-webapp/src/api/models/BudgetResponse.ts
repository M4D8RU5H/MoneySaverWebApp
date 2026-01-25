/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BudgetStatus } from './BudgetStatus';
import type { CurrencyResponse } from './CurrencyResponse';
/**
 * Represents a detailed view of a financial budget, including tracking of expenditures and assigned resources.
 */
export type BudgetResponse = {
    budgetId?: string | null;
    name?: string | null;
    description?: string | null;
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
    assignedWalletIds?: Array<string> | null;
    assignedTransactionCategoryIds?: Array<string> | null;
};

