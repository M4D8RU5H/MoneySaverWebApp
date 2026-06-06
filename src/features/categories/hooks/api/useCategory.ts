"use client";

import { useGetCategory } from '@/api/generated/categories/categories';
import { type TransactionCategoryResponse } from '@/api/generated/models';
import { type UseQueryResult } from '@tanstack/react-query';
import { type ErrorType } from '@/api/axios-instance';
import { type ProblemDetails, type ErrorResponse } from '@/api/generated/models';

export type UseCategoryResult = UseQueryResult<
  TransactionCategoryResponse, 
  ErrorType<ProblemDetails | ErrorResponse>
>;

/**
 * Hook for fetching detailed information about a specific transaction category.
 * Wraps the generated useGetCategory hook.
 */
export const useCategory = (
  categoryId: string,
  options?: Parameters<typeof useGetCategory>[1]
): UseCategoryResult => {
  return useGetCategory(
    categoryId, 
    options
  ) as UseCategoryResult;
};