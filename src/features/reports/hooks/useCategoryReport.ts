// src/features/reports/hooks/useCategoryReport.ts
import { useGetCategoryReport } from '@/api/generated/reports/reports';
import { type TransactionCategoryReportResponse, type TransactionType, type GetCategoryReportParams } from '@/api/generated/models';
import { type UseQueryResult } from '@tanstack/react-query';

export type UseCategoryReportResult = UseQueryResult<TransactionCategoryReportResponse, Error>;

export const useCategoryReport = (
  type: TransactionType,
  params?: GetCategoryReportParams,
  options?: Parameters<typeof useGetCategoryReport>[2]
): UseCategoryReportResult => {
  return useGetCategoryReport(type, params, options) as UseCategoryReportResult;
};