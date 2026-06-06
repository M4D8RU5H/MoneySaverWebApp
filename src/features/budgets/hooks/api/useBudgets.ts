import { useGetBudgets } from '@/api/generated/budgets/budgets';
import { type BudgetListResponse } from '@/api/generated/models';
import { type UseQueryResult } from '@tanstack/react-query';

export type UseBudgetsResult = UseQueryResult<BudgetListResponse, Error>;

/**
 * Hook for fetching a list of budgets with optional filtering.
 * Wraps the Orval-generated useGetBudgets query.
 */
export const useBudgets = (
  params?: Parameters<typeof useGetBudgets>[0],
  options?: Parameters<typeof useGetBudgets>[1]
): UseBudgetsResult => {
  return useGetBudgets(params, options) as UseBudgetsResult;
};