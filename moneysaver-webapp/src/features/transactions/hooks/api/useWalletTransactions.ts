"use client";

import { useGetWalletTransactions } from '@/api/generated/wallets/wallets';
import { type GetWalletTransactionsParams, type PagedTransactionsResponse, type ProblemDetails } from '@/api/generated/models';
import { type UseQueryResult } from '@tanstack/react-query';
import { type ErrorType } from '@/api/axios-instance';

export type UseWalletTransactionsResult = UseQueryResult<PagedTransactionsResponse, ErrorType<ProblemDetails>>;


export const useWalletTransactions = (
  walletId: string,
  params: GetWalletTransactionsParams,
  options?: Parameters<typeof useGetWalletTransactions>[2]
): UseWalletTransactionsResult => {
  const isEnabled = !!walletId && (options?.query?.enabled ?? true);

  return useGetWalletTransactions(
    walletId,
    params,
    {
      ...options,
      query: {
        ...options?.query,
        enabled: isEnabled,
      }
    }
  ) as UseWalletTransactionsResult;
};