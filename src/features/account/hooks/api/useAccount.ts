"use client";

import { useGetMe } from '@/api/generated/user/user';
import { type UserResponse } from '@/api/generated/models';
import { type UseQueryResult } from '@tanstack/react-query';
import { type ErrorType } from '@/api/axios-instance';
import { type ProblemDetails, type ErrorResponse } from '@/api/generated/models';

export type UseAccountResult = UseQueryResult<
  UserResponse, 
  ErrorType<ProblemDetails | ErrorResponse>
>;

/**
 * Hook for fetching information about the currently authenticated user.
 * Wraps the generated useGetMe hook from Orval.
 */
export const useAccount = (
  options?: Parameters<typeof useGetMe>[0]
): UseAccountResult => {
  return useGetMe(
    options
  ) as UseAccountResult;
};