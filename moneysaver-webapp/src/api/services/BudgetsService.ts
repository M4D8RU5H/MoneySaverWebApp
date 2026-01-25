/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BudgetListResponse } from '../models/BudgetListResponse';
import type { BudgetResponse } from '../models/BudgetResponse';
import type { BudgetStatus } from '../models/BudgetStatus';
import type { CreateBudgetRequest } from '../models/CreateBudgetRequest';
import type { UpdateBudgetRequest } from '../models/UpdateBudgetRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BudgetsService {
    /**
     * Creates a new financial budget.
     * Defines a spending limit for specific wallets and categories over a set period.
     * @param requestBody The budget creation payload.
     * @returns BudgetResponse Budget created successfully.
     * @throws ApiError
     */
    public static postApiUsersMeBudgets(
        requestBody?: CreateBudgetRequest,
    ): CancelablePromise<BudgetResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/me/budgets',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Bad Request. Possible reasons:
                - Validation errors (e.g., negative limit, invalid date range).
                - Business rule violations (e.g., duplicate budget name).
                - Malformed request body.`,
                401: `Unauthorized. Authentication token is missing or invalid.`,
            },
        });
    }
    /**
     * Retrieves all budgets for the authenticated user.
     * @param fromDate
     * @param toDate
     * @param status Defines the possible states of a budget's lifecycle.
     * This enum is used in API contracts to indicate the current status of a budget.
     * @returns BudgetListResponse List of budgets retrieved successfully.
     * @throws ApiError
     */
    public static getApiUsersMeBudgets(
        fromDate?: string,
        toDate?: string,
        status?: BudgetStatus,
    ): CancelablePromise<BudgetListResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/me/budgets',
            query: {
                'fromDate': fromDate,
                'toDate': toDate,
                'status': status,
            },
            errors: {
                401: `Unauthorized.`,
            },
        });
    }
    /**
     * Retrieves a specific budget by its identifier.
     * @param id The unique identifier of the budget (UUID).
     * @returns BudgetResponse Budget details retrieved successfully.
     * @throws ApiError
     */
    public static getApiUsersMeBudgets1(
        id: string,
    ): CancelablePromise<BudgetResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/me/budgets/{id}',
            path: {
                'id': id,
            },
            errors: {
                400: `Invalid ID format.`,
                401: `Unauthorized.`,
                403: `Forbidden. The budget belongs to another user.`,
                404: `Budget not found.`,
            },
        });
    }
    /**
     * Updates an existing budget.
     * Modifying parameters like categories or assigned wallets triggers a recalculation of the budget status.
     * @param id The ID of the budget to update.
     * @param requestBody The updated budget configuration.
     * @returns BudgetResponse Budget updated successfully.
     * @throws ApiError
     */
    public static putApiUsersMeBudgets(
        id: string,
        requestBody?: UpdateBudgetRequest,
    ): CancelablePromise<BudgetResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/users/me/budgets/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Validation errors or business rule conflicts.`,
                401: `Unauthorized.`,
                403: `Forbidden. Access to the resource is denied.`,
                404: `Budget not found.`,
            },
        });
    }
    /**
     * Permanently deletes a budget.
     * @param id The ID of the budget to remove.
     * @returns void
     * @throws ApiError
     */
    public static deleteApiUsersMeBudgets(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/users/me/budgets/{id}',
            path: {
                'id': id,
            },
            errors: {
                400: `Invalid ID format.`,
                401: `Unauthorized.`,
                403: `Forbidden. Access denied.`,
                404: `Budget not found.`,
            },
        });
    }
}
