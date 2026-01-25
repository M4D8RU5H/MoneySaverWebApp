/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Represents a request to change the user's account email address.
 * Requires current password confirmation for security purposes.
 */
export type ChangeEmailRequest = {
    /**
     * The new email address to be associated with the account.
     * Must be a valid email format.
     */
    newEmail: string;
    /**
     * The user's current password to authorize the change.
     * This is used as a second factor of authentication for sensitive data modification.
     */
    currentPassword: string;
};

