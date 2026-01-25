/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TransactionType } from './TransactionType';
/**
 * Represents the data required to create a new transaction category.
 * The unique identifier is generated automatically by the system.
 */
export type CreateTransactionCategoryRequest = {
    /**
     * The display name of the category.
     */
    name: string;
    /**
     * URL or identifier for the visual icon associated with the category.
     */
    iconUrl: string;
    /**
     * Hexadecimal color code for UI representation.
     * Must be in the format '#RRGGBB'.
     */
    colorHex: string;
    type: TransactionType;
};

