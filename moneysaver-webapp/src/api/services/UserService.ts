/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AuthenticationResponse } from '../models/AuthenticationResponse';
import type { ChangeEmailRequest } from '../models/ChangeEmailRequest';
import type { ChangePasswordRequest } from '../models/ChangePasswordRequest';
import type { DeleteUserRequest } from '../models/DeleteUserRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UserService {
    /**
     * Updates the authenticated user's email address.
     * Requires the current password for security verification.
     * Returns a new JWT token reflecting the updated identity.
     * @param requestBody The email update details.
     * @returns AuthenticationResponse Email updated successfully. Returns new authentication data.
     * @throws ApiError
     */
    public static patchApiUsersMeEmail(
        requestBody?: ChangeEmailRequest,
    ): CancelablePromise<AuthenticationResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/users/me/email',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Invalid email format or incorrect current password.`,
                401: `Unauthorized.`,
            },
        });
    }
    /**
     * Changes the authenticated user's password.
     * @param requestBody The password change details including confirmation.
     * @returns void
     * @throws ApiError
     */
    public static patchApiUsersMePassword(
        requestBody?: ChangePasswordRequest,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/users/me/password',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Validation failed, passwords do not match, or security policy violation.`,
                401: `Unauthorized.`,
            },
        });
    }
    /**
     * Permanently deletes the authenticated user's account and all associated data.
     * This action is irreversible. All wallets, budgets, and transactions will be removed.
     * @param requestBody The account deletion request containing the password for verification.
     * @returns void
     * @throws ApiError
     */
    public static deleteApiUsersMe(
        requestBody?: DeleteUserRequest,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/users/me',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Incorrect password provided.`,
                401: `Unauthorized.`,
            },
        });
    }
}
