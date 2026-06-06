"use client";

import { useGetBudgetTransactions } from '@/api/generated/budgets/budgets';
import { type GetBudgetTransactionsParams, type PagedTransactionsResponse, type ProblemDetails } from '@/api/generated/models';
import { type UseQueryResult } from '@tanstack/react-query';
import { type ErrorType } from '@/api/axios-instance';

export type UseBudgetTransactionsResult = UseQueryResult<PagedTransactionsResponse, ErrorType<ProblemDetails>>;


export const useBudgetTransactions = (
  budgetId: string,
  params: GetBudgetTransactionsParams,
  options?: Parameters<typeof useGetBudgetTransactions>[2]
): UseBudgetTransactionsResult => {
    
  const isEnabled = !!budgetId && (options?.query?.enabled ?? true);

  return useGetBudgetTransactions(
    budgetId,
    params,
    {
      ...options,
      query: {
        ...options?.query,
        enabled: isEnabled,
      }
    }
  ) as UseBudgetTransactionsResult;
};