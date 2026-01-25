/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Represents the data required to create a new financial budget.
 * This DTO defines the contract exposed by the API for budget creation.
 */
export type CreateBudgetRequest = {
    /**
     * The name of the budget.
     */
    name: string;
    /**
     * An optional detailed description of the budget's purpose.
     */
    description?: string | null;
    /**
     * The maximum spending limit for this budget.
     */
    limit: number;
    /**
     * ISO 4217 three-letter currency code associated with this budget.
     */
    currencyCode: string;
    /**
     * The inclusive start date of the budget period.
     */
    startDate: string;
    /**
     * The inclusive end date of the budget period.
     */
    endDate: string;
    /**
     * URL to the icon representing the budget.
     */
    iconUrl: string;
    /**
     * Hexadecimal color code for UI representation.
     */
    colorHex: string;
    /**
     * List of wallet identifiers to be tracked by this budget.
     * Must contain at least one wallet.
     */
    walletIdsToAssign: Array<string>;
    /**
     * List of transaction category identifiers to be included in this budget.
     * Must contain at least one category.
     */
    transactionCategoryIdsToAssign: Array<string>;
};

