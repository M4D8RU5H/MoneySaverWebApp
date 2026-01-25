/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TransactionReference } from './TransactionReference';
/**
 * Represents a bulk request to remove multiple transactions across different wallets.
 */
export type RemoveTransactionsFromWalletsRequest = {
    /**
     * The list of unique transaction references to be removed.
     * Must contain at least one reference.
     */
    transactions: Array<TransactionReference>;
};

