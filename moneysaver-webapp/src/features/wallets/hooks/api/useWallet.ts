import { useGetWallet } from '@/api/generated/wallets/wallets';
import { type WalletResponse } from '@/api/generated/models';
import { type UseQueryResult } from '@tanstack/react-query';
import { type ErrorType } from '@/api/axios-instance';
import { type ProblemDetails, type ErrorResponse } from '@/api/generated/models';

export type UseWalletResult = UseQueryResult<
  WalletResponse, 
  ErrorType<ProblemDetails | ErrorResponse>
>;

/**
 * Hook for fetching detailed information about a specific wallet.
 * Wraps the generated useGetWallet hook.
 */
export const useWallet = (
  walletId: string,
  options?: Parameters<typeof useGetWallet>[1]
): UseWalletResult => {
  return useGetWallet(
    walletId, 
    options
  ) as UseWalletResult;
};