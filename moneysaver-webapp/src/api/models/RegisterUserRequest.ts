/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Represents the request payload required to register a new user account.
 */
export type RegisterUserRequest = {
    /**
     * The email address to be associated with the new user account.
     * Must be a valid email format.
     */
    email: string;
    /**
     * The plain-text password provided during registration.
     */
    password: string;
    /**
     * The ISO 4217 three-letter currency code associated
     * with the user's primary wallet.
     */
    currencyCode: string;
};

