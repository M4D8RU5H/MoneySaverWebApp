/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Represents a request to permanently delete the user's account.
 * This operation is destructive and requires password confirmation.
 */
export type DeleteUserRequest = {
    /**
     * The user's current password to authorize the account termination.
     * This acts as a security gate for high-impact destructive operations.
     */
    password: string;
};

