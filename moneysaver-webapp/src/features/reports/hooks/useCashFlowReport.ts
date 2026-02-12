import { useGetCashFlow } from '@/api/generated/reports/reports';
import { type CashFlowReportResponse } from '@/api/generated/models';
import { type UseQueryResult } from '@tanstack/react-query';

/**
 * Professional wrapper for GetCashFlow summary.
 * Provides explicit return types to resolve Orval's generic inference issues.
 */
export type UseCashFlowResult = UseQueryResult<CashFlowReportResponse, Error>;

export const useCashFlowReport = (
  params?: Parameters<typeof useGetCashFlow>[0]
): UseCashFlowResult => {
  return useGetCashFlow(params) as UseCashFlowResult;
};