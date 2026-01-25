/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Represents the request payload required to authenticate a user
 * and obtain an access token.
 */
export type LoginUserRequest = {
    /**
     * The user's registered email address.
     * Must be a valid email format.
     */
    email: string;
    /**
     * The user's plain-text password.
     */
    password: string;
};

