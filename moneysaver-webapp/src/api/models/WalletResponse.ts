/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CurrencyResponse } from './CurrencyResponse';
/**
 * Detailed information about a specific wallet, used for detail views and edit forms.
 * Provides a comprehensive overview of financial standing and visual configuration.
 */
export type WalletResponse = {
    /**
     * Unique identifier of the wallet.
     */
    walletId?: string | null;
    /**
     * Display name of the wallet.
     */
    name?: string | null;
    /**
     * Optional detailed description of the wallet's purpose.
     */
    description?: string | null;
    /**
     * The starting balance set when the wallet was created.
     * This value is static and serves as the baseline for balance calculations.
     */
    initialBalance?: number;
    /**
     * The current real-time balance.
     * Calculated as: MoneySaver.Contracts.Wallets.Responses.WalletResponse.InitialBalance + Total Credits - Total Debits.
     */
    currentBalance?: number;
    currency?: CurrencyResponse;
    /**
     * URL or identifier for the wallet's visual icon.
     */
    iconUrl?: string | null;
    /**
     * Hexadecimal color code for UI themes and charts.
     */
    colorHex?: string | null;
};

