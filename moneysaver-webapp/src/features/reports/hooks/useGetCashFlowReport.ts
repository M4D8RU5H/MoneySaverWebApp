import { useGetCashFlow } from '@/api/generated/reports/reports';
import { type GetCashFlowParams } from '@/api/generated/models';

/**
 * Generic hook for fetching cash flow summary.
 */
export const useGetCashFlowReport = (params?: GetCashFlowParams) => {
  return useGetCashFlow(params);
};