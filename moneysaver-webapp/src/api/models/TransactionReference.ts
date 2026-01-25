/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Represents a composite reference to a specific transaction within a wallet.
 */
export type TransactionReference = {
    /**
     * The unique identifier of the wallet containing the transaction.
     */
    walletId: string;
    /**
     * The unique identifier of the transaction to be deleted.
     */
    transactionId: string;
};

