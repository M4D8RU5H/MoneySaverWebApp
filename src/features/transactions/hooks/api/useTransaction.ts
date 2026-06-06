import { useGetTransaction } from '@/api/generated/wallets/wallets';
import { type TransactionResponse } from '@/api/generated/models';
import { type UseQueryResult } from '@tanstack/react-query';
import { type ErrorType } from '@/api/axios-instance';
import { type ProblemDetails, type ErrorResponse } from '@/api/generated/models';

export type UseTransactionResult = UseQueryResult<
  TransactionResponse, 
  ErrorType<ProblemDetails | ErrorResponse>
>;

/**
 * Hook for fetching detailed information about a specific transaction.
 * Requires both the source wallet identifier and the transaction identifier.
 */
export const useTransaction = (
  walletId: string,
  transactionId: string,
  options?: Parameters<typeof useGetTransaction>[2]
): UseTransactionResult => {
  return useGetTransaction(
    walletId, 
    transactionId, 
    options
  ) as UseTransactionResult;
};