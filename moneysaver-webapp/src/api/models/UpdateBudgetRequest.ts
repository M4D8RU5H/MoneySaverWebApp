/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Represents the data required to update an existing financial budget.
 * All fields should be provided to perform a full update.
 */
export type UpdateBudgetRequest = {
    /**
     * The updated name of the budget.
     */
    name: string;
    /**
     * The updated description of the budget.
     */
    description?: string | null;
    /**
     * The updated maximum spending limit.
     */
    limit: number;
    /**
     * ISO 4217 three-letter currency code associated with this budget.
     */
    currencyCode: string;
    /**
     * The updated inclusive start date of the budget period.
     */
    startDate: string;
    /**
     * The updated inclusive end date of the budget period.
     */
    endDate: string;
    /**
     * URL to the updated icon representing the budget.
     */
    iconUrl: string;
    /**
     * Updated hexadecimal color code for the UI.
     */
    colorHex: string;
    /**
     * Complete list of wallet identifiers assigned to this budget.
     * Previous assignments will be replaced.
     * Must contain at least one wallet.
     */
    walletIdsToAssign: Array<string>;
    /**
     * Complete list of transaction category identifiers assigned to this budget.
     * Previous assignments will be replaced.
     * Must contain at least one category.
     */
    transactionCategoryIdsToAssign: Array<string>;
};

