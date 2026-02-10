// features/wallets/api/useTotalBalance.ts
import { useGetWalletsTotalBalance } from '@/api/generated/wallets/wallets';
import { type WalletTotalBalanceResponse } from '@/api/generated/models';
import { type UseQueryResult } from '@tanstack/react-query';

export type UseTotalBalanceResult = UseQueryResult<WalletTotalBalanceResponse, Error>;

export const useTotalBalance = (
  options?: Parameters<typeof useGetWalletsTotalBalance>[0]
): UseTotalBalanceResult => {
  return useGetWalletsTotalBalance(options) as UseTotalBalanceResult;
};