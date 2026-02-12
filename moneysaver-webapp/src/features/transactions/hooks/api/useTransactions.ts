"use client";

import { useGetTransactions } from '@/api/generated/transactions/transactions';
import { type GetTransactionsParams, type PagedTransactionsResponse, type ProblemDetails } from '@/api/generated/models';
import { type UseQueryResult } from '@tanstack/react-query';
import { type ErrorType } from '@/api/axios-instance';

export type UseTransactionsResult = UseQueryResult<PagedTransactionsResponse, ErrorType<ProblemDetails>>;


export const useTransactions = (
  params?: GetTransactionsParams,
  options?: Parameters<typeof useGetTransactions>[1]
): UseTransactionsResult => {
  return useGetTransactions(params, options) as UseTransactionsResult;
};