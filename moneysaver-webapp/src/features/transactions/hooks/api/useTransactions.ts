import { useGetTransactions } from '@/api/generated/transactions/transactions';
import { type PagedTransactionsResponse, type GetTransactionsParams } from '@/api/generated/models';
import { type UseQueryResult } from '@tanstack/react-query';
import { type ErrorType } from '@/api/axios-instance';
import { type ProblemDetails } from '@/api/generated/models';

export type UseTransactionsResult = UseQueryResult<PagedTransactionsResponse, ErrorType<ProblemDetails>>;

/**
 * Hook for fetching paginated and filtered transactions across all user assets.
 * Supports cross-wallet filtering, budget scoping, and financial aggregates.
 */
export const useTransactions = (
  params?: GetTransactionsParams,
  options?: Parameters<typeof useGetTransactions>[1]
): UseTransactionsResult => {
  return useGetTransactions(params, options) as UseTransactionsResult;
};