/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Represents the data required to create a new financial wallet.
 * The unique identifier is generated automatically by the system.
 */
export type CreateWalletRequest = {
    /**
     * The display name of the wallet.
     */
    name: string;
    /**
     * An optional detailed description of the wallet's purpose.
     */
    description?: string | null;
    /**
     * The ISO 4217 three-letter currency code for this wallet.
     */
    currencyCode: string;
    /**
     * The starting amount of money in the wallet at the time of creation.
     */
    initialBalance?: number;
    /**
     * URL or identifier for the visual icon associated with the wallet.
     */
    iconUrl: string;
    /**
     * Hexadecimal color code for UI representation and themes.
     */
    colorHex: string;
};

