/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CurrencyResponse } from './CurrencyResponse';
import type { TransactionCategoryResponse } from './TransactionCategoryResponse';
import type { TransactionType } from './TransactionType';
/**
 * Represents a condensed transaction record for historical list views.
 * Provides essential wallet and category metadata to render the list without extra requests.
 */
export type TransactionListItemResponse = {
    /**
     * Unique identifier of the transaction.
     */
    transactionId?: string | null;
    /**
     * Identifier of the wallet that owns the transaction.
     */
    walletId?: string | null;
    /**
     * Display name of the wallet.
     */
    walletName?: string | null;
    /**
     * The value of the transaction in the original currency.
     */
    amount?: number;
    currency?: CurrencyResponse;
    category?: TransactionCategoryResponse;
    type?: TransactionType;
    /**
     * The date when the transaction occurred.
     */
    date?: string;
};

