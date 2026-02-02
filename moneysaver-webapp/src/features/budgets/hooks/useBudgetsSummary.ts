import { useGetBudgetsSummary } from "@/api/generated/budgets/budgets";
import { type BudgetsSummaryResponse } from "@/api/generated/models";
import { type UseQueryResult } from "@tanstack/react-query";

/**
 * Professional wrapper for GetBudgetsSummary.
 * Provides explicit return types to resolve Orval's generic inference issues.
 */
export type UseBudgetsSummaryResult = UseQueryResult<BudgetsSummaryResponse, Error>;

export const useBudgetsSummary = (
  options?: Parameters<typeof useGetBudgetsSummary>[0]
): UseBudgetsSummaryResult => {
  return useGetBudgetsSummary(options) as UseBudgetsSummaryResult;
};
