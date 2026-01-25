/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CurrencyResponse } from './CurrencyResponse';
/**
 * Represents a successful authentication response containing the authenticated user's identity,
 * access credentials, and preferences.
 */
export type AuthenticationResponse = {
    /**
     * The unique identifier of the authenticated user.
     */
    userId?: string | null;
    /**
     * The email address of the authenticated user.
     */
    email?: string | null;
    defaultCurrency?: CurrencyResponse;
    /**
     * The bearer access token (JWT) to be used for authorized requests.
     * Include this token in the 'Authorization' header using the 'Bearer' scheme.
     */
    token?: string | null;
};

