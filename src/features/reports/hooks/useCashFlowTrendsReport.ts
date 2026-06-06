import { useGetCashFlowTrends } from '@/api/generated/reports/reports';
import { type CashFlowTrendsReportResponse } from '@/api/generated/models';
import { type UseQueryResult } from '@tanstack/react-query';

/**
 * Professional wrapper for GetCashFlowTrends.
 * Provides explicit return types to resolve Orval's generic inference issues.
 */
export type UseCashFlowTrendsResult = UseQueryResult<CashFlowTrendsReportResponse, Error>;

export const useCashFlowTrendsReport = (
  options?: Parameters<typeof useGetCashFlowTrends>[0]
): UseCashFlowTrendsResult => {
  return useGetCashFlowTrends(options) as UseCashFlowTrendsResult;
};