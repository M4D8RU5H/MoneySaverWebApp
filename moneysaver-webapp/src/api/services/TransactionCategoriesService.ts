/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateTransactionCategoryRequest } from '../models/CreateTransactionCategoryRequest';
import type { TransactionCategoryResponse } from '../models/TransactionCategoryResponse';
import type { UpdateTransactionCategoryRequest } from '../models/UpdateTransactionCategoryRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TransactionCategoriesService {
    /**
     * Creates a new transaction category.
     * @param requestBody The category details including name, icon, and color.
     * @returns TransactionCategoryResponse Category created successfully.
     * @throws ApiError
     */
    public static postApiUsersMeTransactionCategories(
        requestBody?: CreateTransactionCategoryRequest,
    ): CancelablePromise<TransactionCategoryResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/me/transaction-categories',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Invalid request data or duplicate category name.`,
                401: `Unauthorized. Bearer token is missing or invalid.`,
            },
        });
    }
    /**
     * Lists all transaction categories belonging to the authenticated user.
     * @returns TransactionCategoryResponse List of categories retrieved successfully.
     * @throws ApiError
     */
    public static getApiUsersMeTransactionCategories(): CancelablePromise<Array<TransactionCategoryResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/me/transaction-categories',
            errors: {
                401: `Unauthorized.`,
            },
        });
    }
    /**
     * Retrieves a specific transaction category by its identifier.
     * @param id The unique identifier of the category.
     * @returns TransactionCategoryResponse Category details retrieved successfully.
     * @throws ApiError
     */
    public static getApiUsersMeTransactionCategories1(
        id: string,
    ): CancelablePromise<TransactionCategoryResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/me/transaction-categories/{id}',
            path: {
                'id': id,
            },
            errors: {
                400: `Invalid ID format.`,
                401: `Unauthorized.`,
                403: `Forbidden. Accessing a category owned by another user.`,
                404: `Category not found.`,
            },
        });
    }
    /**
     * Updates an existing transaction category.
     * @param id The ID of the category to update.
     * @param requestBody The updated category data.
     * @returns TransactionCategoryResponse Category updated successfully.
     * @throws ApiError
     */
    public static putApiUsersMeTransactionCategories(
        id: string,
        requestBody?: UpdateTransactionCategoryRequest,
    ): CancelablePromise<TransactionCategoryResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/users/me/transaction-categories/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Validation errors or name conflict.`,
                401: `Unauthorized.`,
                403: `Forbidden. Access denied or ownership verification failed.`,
                404: `Category not found.`,
            },
        });
    }
    /**
     * Deletes a transaction category.
     * @param id The ID of the category to remove.
     * @returns void
     * @throws ApiError
     */
    public static deleteApiUsersMeTransactionCategories(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/users/me/transaction-categories/{id}',
            path: {
                'id': id,
            },
            errors: {
                401: `Unauthorized.`,
                403: `Forbidden. Access denied.`,
                404: `Category not found.`,
            },
        });
    }
}
