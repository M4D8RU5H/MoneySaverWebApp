/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Represents the data required to update an existing transaction category.
 * The category identifier should be provided in the request URL.
 */
export type UpdateTransactionCategoryRequest = {
    /**
     * The updated display name of the category.
     */
    name: string;
    /**
     * The updated URL or identifier for the category icon.
     */
    iconUrl: string;
    /**
     * The updated hexadecimal color code for UI representation.
     * Must be in the format '#RRGGBB'.
     */
    colorHex: string;
};

