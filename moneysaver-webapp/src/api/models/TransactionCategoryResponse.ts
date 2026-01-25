/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TransactionType } from './TransactionType';
/**
 * Represents a transaction category with its visual and functional configuration.
 */
export type TransactionCategoryResponse = {
    categoryId?: string | null;
    name?: string | null;
    iconUrl?: string | null;
    colorHex?: string | null;
    type?: TransactionType;
};

