import { useGetWallets } from '@/api/generated/wallets/wallets';
import { type WalletListResponse } from '@/api/generated/models';
import { type UseQueryResult } from '@tanstack/react-query';

export type UseWalletsResult = UseQueryResult<WalletListResponse, Error>;

export const useWallets = (
  options?: Parameters<typeof useGetWallets>[0]
): UseWalletsResult => {
  return useGetWallets(options) as UseWalletsResult;
}; 