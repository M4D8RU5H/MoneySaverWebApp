/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateWalletRequest } from '../models/CreateWalletRequest';
import type { UpdateWalletRequest } from '../models/UpdateWalletRequest';
import type { WalletResponse } from '../models/WalletResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class WalletsService {
    /**
     * Creates a new wallet for the current user.
     * @param requestBody The wallet configuration including currency and initial balance.
     * @returns WalletResponse Wallet created successfully.
     * @throws ApiError
     */
    public static postApiUsersMeWallets(
        requestBody?: CreateWalletRequest,
    ): CancelablePromise<WalletResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/me/wallets',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Invalid request data (e.g., unsupported currency code).`,
                401: `Unauthorized.`,
            },
        });
    }
    /**
     * Lists all wallets belonging to the authenticated user.
     * @returns WalletResponse List of wallets retrieved successfully.
     * @throws ApiError
     */
    public static getApiUsersMeWallets(): CancelablePromise<Array<WalletResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/me/wallets',
            errors: {
                401: `Unauthorized.`,
            },
        });
    }
    /**
     * Retrieves details of a specific wallet.
     * @param id The unique identifier of the wallet.
     * @returns WalletResponse Wallet details retrieved successfully.
     * @throws ApiError
     */
    public static getApiUsersMeWallets1(
        id: string,
    ): CancelablePromise<WalletResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/me/wallets/{id}',
            path: {
                'id': id,
            },
            errors: {
                400: `Invalid ID format.`,
                401: `Unauthorized.`,
                403: `Forbidden. Accessing a wallet owned by another user.`,
                404: `Wallet not found.`,
            },
        });
    }
    /**
     * Updates an existing wallet's configuration.
     * @param id The unique identifier of the wallet to update.
     * @param requestBody The updated wallet details.
     * @returns WalletResponse Wallet updated successfully.
     * @throws ApiError
     */
    public static putApiUsersMeWallets(
        id: string,
        requestBody?: UpdateWalletRequest,
    ): CancelablePromise<WalletResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/users/me/wallets/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Validation errors.`,
                401: `Unauthorized.`,
                403: `Forbidden. Access denied.`,
                404: `Wallet not found.`,
            },
        });
    }
    /**
     * Permanently deletes a wallet and removes its association with future transactions.
     * @param id The unique identifier of the wallet to delete.
     * @returns void
     * @throws ApiError
     */
    public static deleteApiUsersMeWallets(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/users/me/wallets/{id}',
            path: {
                'id': id,
            },
            errors: {
                400: `Invalid ID format.`,
                401: `Unauthorized.`,
                403: `Forbidden. Access denied.`,
                404: `Wallet not found.`,
            },
        });
    }
}
