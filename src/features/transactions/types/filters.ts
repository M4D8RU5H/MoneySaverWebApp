import type { TransactionType } from "@/api/generated/models";

export interface UnifiedTransactionFilters {
  walletIds: string[];
  budgetIds: string[];
  categoryIds: string[];
  transactionType?: TransactionType;
  minAmount?: number;
  maxAmount?: number;
  fromDate?: string;
  toDate?: string;
  range?: string;
  dateMode: string;
  pageNumber: number;
  pageSize: number;
}