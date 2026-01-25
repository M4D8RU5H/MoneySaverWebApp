/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AuthenticationResponse } from '../models/AuthenticationResponse';
import type { LoginUserRequest } from '../models/LoginUserRequest';
import type { RegisterUserRequest } from '../models/RegisterUserRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AuthService {
    /**
     * Registers a new user account.
     * Creates a new user profile with the specified credentials and wallet preferences.
     * @param requestBody The registration payload containing email, password, and currency.
     * @returns AuthenticationResponse Registration successful. Returns user data and access token.
     * @throws ApiError
     */
    public static postApiAuthRegister(
        requestBody?: RegisterUserRequest,
    ): CancelablePromise<AuthenticationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/register',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Validation failed (e.g., invalid email format) or email is already in use.`,
            },
        });
    }
    /**
     * Authenticates an existing user.
     * Verifies credentials and issues a JWT for authorized access.
     * @param requestBody The login credentials.
     * @returns AuthenticationResponse Authentication successful. Returns access token.
     * @throws ApiError
     */
    public static postApiAuthLogin(
        requestBody?: LoginUserRequest,
    ): CancelablePromise<AuthenticationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/auth/login',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Invalid request format (e.g., missing fields).`,
                401: `Invalid credentials provided.`,
            },
        });
    }
}
