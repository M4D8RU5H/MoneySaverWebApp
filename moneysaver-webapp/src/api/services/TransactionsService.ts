/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddTransactionToWalletRequest } from '../models/AddTransactionToWalletRequest';
import type { PagedTransactionsResponse } from '../models/PagedTransactionsResponse';
import type { RemoveTransactionsFromWalletsRequest } from '../models/RemoveTransactionsFromWalletsRequest';
import type { TransactionListItemResponse } from '../models/TransactionListItemResponse';
import type { TransactionType } from '../models/TransactionType';
import type { UpdateTransactionRequest } from '../models/UpdateTransactionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TransactionsService {
    /**
     * Retrieves a paginated and filtered list of transactions across all user assets.
     * @param walletIds Optional filter to restrict results to specific wallets.
     * @param budgetIds Optional filter to restrict results to specific budgets.
     * @param transactionType Optional filter to restrict transactions to a specific type.
     * See MoneySaver.Contracts.Common.TransactionType for possible values.
     * @param categoryIds Filter by one or more transaction category identifiers.
     * @param minAmount Filter transactions with amount greater than or equal to this value.
     * @param maxAmount Filter transactions with amount less than or equal to this value.
     * @param fromDate Filter transactions occurring on or after this UTC date.
     * @param toDate Filter transactions occurring on or before this UTC date.
     * @param pageNumber The page number to retrieve. Starts from 1.
     * @param pageSize The number of records per page.
     * @returns PagedTransactionsResponse Returns paged transactions and aggregated sums.
     * @throws ApiError
     */
    public static getApiUsersMeTransactions(
        walletIds?: Array<string>,
        budgetIds?: Array<string>,
        transactionType?: TransactionType,
        categoryIds?: Array<string>,
        minAmount?: number,
        maxAmount?: number,
        fromDate?: string,
        toDate?: string,
        pageNumber?: number,
        pageSize?: number,
    ): CancelablePromise<PagedTransactionsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/me/transactions',
            query: {
                'walletIds': walletIds,
                'budgetIds': budgetIds,
                'transactionType': transactionType,
                'categoryIds': categoryIds,
                'minAmount': minAmount,
                'maxAmount': maxAmount,
                'fromDate': fromDate,
                'toDate': toDate,
                'pageNumber': pageNumber,
                'pageSize': pageSize,
            },
            errors: {
                401: `Unauthorized. Bearer token is missing or invalid.`,
            },
        });
    }
    /**
     * Retrieves transactions scoped to a specific wallet.
     * @param walletId The wallet identifier.
     * @param transactionType Optional filter to restrict transactions to a specific type.
     * See MoneySaver.Contracts.Common.TransactionType for possible values.
     * @param categoryIds Filter by one or more transaction category identifiers.
     * @param minAmount Filter transactions with amount greater than or equal to this value.
     * @param maxAmount Filter transactions with amount less than or equal to this value.
     * @param fromDate Filter transactions occurring on or after this UTC date.
     * @param toDate Filter transactions occurring on or before this UTC date.
     * @param pageNumber The page number to retrieve. Starts from 1.
     * @param pageSize The number of records per page.
     * @returns PagedTransactionsResponse Returns transactions for the specified wallet.
     * @throws ApiError
     */
    public static getApiUsersMeWalletsTransactions(
        walletId: string,
        transactionType?: TransactionType,
        categoryIds?: Array<string>,
        minAmount?: number,
        maxAmount?: number,
        fromDate?: string,
        toDate?: string,
        pageNumber?: number,
        pageSize?: number,
    ): CancelablePromise<PagedTransactionsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/me/wallets/{walletId}/transactions',
            path: {
                'walletId': walletId,
            },
            query: {
                'transactionType': transactionType,
                'categoryIds': categoryIds,
                'minAmount': minAmount,
                'maxAmount': maxAmount,
                'fromDate': fromDate,
                'toDate': toDate,
                'pageNumber': pageNumber,
                'pageSize': pageSize,
            },
            errors: {
                401: `Unauthorized.`,
                403: `Forbidden. Wallet does not belong to the user.`,
                404: `Wallet not found.`,
            },
        });
    }
    /**
     * Creates a new transaction within a specific wallet.
     * @param walletId The wallet ID where the transaction occurred.
     * @param requestBody Transaction details.
     * @returns TransactionListItemResponse Transaction created successfully.
     * @throws ApiError
     */
    public static postApiUsersMeWalletsTransactions(
        walletId: string,
        requestBody?: AddTransactionToWalletRequest,
    ): CancelablePromise<TransactionListItemResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/me/wallets/{walletId}/transactions',
            path: {
                'walletId': walletId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Invalid data or business rule violation.`,
                401: `Unauthorized.`,
                403: `Forbidden. Access to the target wallet is denied.`,
            },
        });
    }
    /**
     * Retrieves transactions (expenses) scoped to a specific budget.
     * @param budgetId The budget identifier.
     * @param walletIds Filter transactions by one or more wallet identifiers.
     * @param categoryIds Filter by one or more transaction category identifiers.
     * @param minAmount Filter transactions with amount greater than or equal to this value.
     * @param maxAmount Filter transactions with amount less than or equal to this value.
     * @param fromDate Filter transactions occurring on or after this UTC date.
     * @param toDate Filter transactions occurring on or before this UTC date.
     * @param pageNumber The page number to retrieve. Starts from 1.
     * @param pageSize The number of records per page.
     * @returns PagedTransactionsResponse Returns expenses linked to the budget.
     * @throws ApiError
     */
    public static getApiUsersMeBudgetsTransactions(
        budgetId: string,
        walletIds?: Array<string>,
        categoryIds?: Array<string>,
        minAmount?: number,
        maxAmount?: number,
        fromDate?: string,
        toDate?: string,
        pageNumber?: number,
        pageSize?: number,
    ): CancelablePromise<PagedTransactionsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/me/budgets/{budgetId}/transactions',
            path: {
                'budgetId': budgetId,
            },
            query: {
                'walletIds': walletIds,
                'categoryIds': categoryIds,
                'minAmount': minAmount,
                'maxAmount': maxAmount,
                'fromDate': fromDate,
                'toDate': toDate,
                'pageNumber': pageNumber,
                'pageSize': pageSize,
            },
            errors: {
                401: `Unauthorized.`,
                403: `Forbidden. Budget access denied or budget owned by another user.`,
            },
        });
    }
    /**
     * Retrieves a specific transaction.
     * @param walletId
     * @param transactionId
     * @returns TransactionListItemResponse Transaction details retrieved.
     * @throws ApiError
     */
    public static getApiUsersMeWalletsTransactions1(
        walletId: string,
        transactionId: string,
    ): CancelablePromise<TransactionListItemResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/me/wallets/{walletId}/transactions/{transactionId}',
            path: {
                'walletId': walletId,
                'transactionId': transactionId,
            },
            errors: {
                401: `Unauthorized.`,
                403: `Forbidden. Ownership verification failed.`,
                404: `Transaction or wallet not found.`,
            },
        });
    }
    /**
     * Updates transaction details.
     * @param walletId
     * @param transactionId
     * @param requestBody
     * @returns TransactionListItemResponse Transaction updated successfully.
     * @throws ApiError
     */
    public static putApiUsersMeWalletsTransactions(
        walletId: string,
        transactionId: string,
        requestBody?: UpdateTransactionRequest,
    ): CancelablePromise<TransactionListItemResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/users/me/wallets/{walletId}/transactions/{transactionId}',
            path: {
                'walletId': walletId,
                'transactionId': transactionId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Validation error.`,
                401: `Unauthorized.`,
                403: `Forbidden. Access denied.`,
                404: `Transaction not found.`,
            },
        });
    }
    /**
     * Deletes a transaction from a specific wallet.
     * @param walletId
     * @param transactionId
     * @returns void
     * @throws ApiError
     */
    public static deleteApiUsersMeWalletsTransactions(
        walletId: string,
        transactionId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/users/me/wallets/{walletId}/transactions/{transactionId}',
            path: {
                'walletId': walletId,
                'transactionId': transactionId,
            },
            errors: {
                401: `Unauthorized.`,
                403: `Forbidden. Access denied.`,
                404: `Transaction not found.`,
            },
        });
    }
    /**
     * Performs a bulk deletion of multiple transactions across wallets.
     * @param requestBody
     * @returns void
     * @throws ApiError
     */
    public static deleteApiUsersMeTransactionsBulkDelete(
        requestBody?: RemoveTransactionsFromWalletsRequest,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/users/me/transactions/bulk-delete',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Invalid bulk request.`,
                401: `Unauthorized.`,
            },
        });
    }
}
