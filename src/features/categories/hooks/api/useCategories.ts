import { useGetCategories } from '@/api/generated/categories/categories';
import { type TransactionCategoryListResponse } from '@/api/generated/models';
import { type UseQueryResult } from '@tanstack/react-query';

export type UseCategoriesResult = UseQueryResult<TransactionCategoryListResponse, Error>;

export const useCategories = (
  params?: Parameters<typeof useGetCategories>[0],
  options?: Parameters<typeof useGetCategories>[1]
): UseCategoriesResult => {
  return useGetCategories(params, options) as UseCategoriesResult;
};