/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Represents a request to update the user's account password.
 * Requires current password confirmation and dual-entry of the new password.
 */
export type ChangePasswordRequest = {
    /**
     * The user's existing password for identity verification.
     * Used as a security factor before allowing credential changes.
     */
    currentPassword: string;
    /**
     * The new password to be set for the account.
     */
    newPassword: string;
    /**
     * A confirmation field to ensure the new password was typed correctly.
     * Must match MoneySaver.Contracts.Users.ChangePasswordRequest.NewPassword.
     */
    confirmNewPassword: string;
};

