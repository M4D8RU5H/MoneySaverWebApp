/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Represents the data required to update an existing financial wallet.
 * The wallet identifier must be provided in the request URL, not in the body.
 */
export type UpdateWalletRequest = {
    /**
     * The updated display name of the wallet.
     */
    name: string;
    /**
     * An optional updated description of the wallet's purpose.
     */
    description?: string | null;
    /**
     * The adjusted initial balance.
     * Note: Changing this value will recompute the current total balance.
     */
    initialBalance?: number;
    /**
     * The updated URL or identifier for the wallet icon.
     */
    iconUrl: string;
    /**
     * The updated hexadecimal color code for UI representation.
     */
    colorHex: string;
};

