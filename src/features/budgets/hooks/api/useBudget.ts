import { useGetBudget } from '@/api/generated/budgets/budgets';
import { type BudgetResponse } from '@/api/generated/models';
import { type UseQueryResult } from '@tanstack/react-query';
import { type ErrorType } from '@/api/axios-instance';
import { type ProblemDetails, type ErrorResponse } from '@/api/generated/models';

export type UseBudgetResult = UseQueryResult<
  BudgetResponse, 
  ErrorType<ProblemDetails | ErrorResponse>
>;

/**
 * Hook for fetching detailed information about a specific budget.
 * Wraps the generated useGetBudget hook.
 */
export const useBudget = (
  budgetId: string,
  options?: Parameters<typeof useGetBudget>[1]
): UseBudgetResult => {
  return useGetBudget(
    budgetId, 
    options
  ) as UseBudgetResult;
};