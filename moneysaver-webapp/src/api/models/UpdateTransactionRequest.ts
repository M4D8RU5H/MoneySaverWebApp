/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Represents the data required to update an existing financial transaction.
 */
export type UpdateTransactionRequest = {
    /**
     * The monetary value of the transaction.
     * Must be greater than 0.
     */
    amount?: number;
    /**
     * An optional note or label for the transaction.
     * Maximum length is 200 characters.
     */
    description?: string | null;
    /**
     * The date when the transaction occurred.
     */
    date: string;
    /**
     * The unique identifier of the category this transaction belongs to.
     */
    categoryId: string;
};

