import type { TransactionType } from "@/api/generated/models";

export interface UnifiedTransactionFilters {
  /* Relational identifiers */
  walletIds: string[];
  budgetIds: string[];
  categoryIds: string[];
  
  /* Value-based constraints */
  transactionType?: TransactionType;
  minAmount?: number;
  maxAmount?: number;
  
  /* Temporal constraints (ISO strings) */
  fromDate?: string;
  toDate?: string;
  
  /* Pagination */
  pageNumber: number;
  pageSize: number;
}