// src/features/transactions/hooks/useRecentTransactions.ts
import { useMemo } from "react";
import { useTransactions, type UseTransactionsResult } from "./useTransactions";
import { resolveDateRange, type DateRangePresetType } from "../constants/date-ranges";
import { type GetTransactionsParams } from "@/api/generated/models";

interface UseRecentTransactionsOptions extends Omit<GetTransactionsParams, 'fromDate' | 'toDate'> {
  range?: DateRangePresetType;
  fromDate?: string;
  toDate?: string;
}

export const useRecentTransactions = (
  options: UseRecentTransactionsOptions = {}
): UseTransactionsResult => {
  const { range, fromDate, toDate, ...restParams } = options;

  const queryParams = useMemo(() => {
    const rangeDates = range ? resolveDateRange(range) : { fromDate: undefined, toDate: undefined };

    return {
      ...restParams,
      fromDate: fromDate ?? rangeDates.fromDate,
      toDate: toDate ?? rangeDates.toDate,
    } as GetTransactionsParams;
  }, [range, fromDate, toDate, restParams]);

  return useTransactions(queryParams);
};