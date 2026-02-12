import type { UnifiedTransactionFilters } from "../types/filters";
import type { 
  GetTransactionsParams, 
  GetWalletTransactionsParams, 
  GetBudgetTransactionsParams, 
  GetCategoryTransactionsParams 
} from "@/api/generated/models";

/* Strip undefined values and empty arrays to keep URL clean */
const clean = <T extends Record<string, any>>(obj: T): T => {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, v]) => 
      v != null && (Array.isArray(v) ? v.length > 0 : true)
    )
  ) as T;
};

/* Mapper for /transactions */
export const mapToGlobalParams = (f: UnifiedTransactionFilters): GetTransactionsParams => 
  clean({
    walletIds: f.walletIds, 
    budgetIds: f.budgetIds,
    categoryIds: f.categoryIds,
    transactionType: f.transactionType,
    minAmount: f.minAmount,
    maxAmount: f.maxAmount,
    fromDate: f.fromDate,
    toDate: f.toDate,
    pageNumber: f.pageNumber,
    pageSize: f.pageSize
  });

/* Mapper for /wallets/{id}/transactions */
export const mapToWalletParams = (f: UnifiedTransactionFilters): GetWalletTransactionsParams => 
  clean({
    budgetIds: f.budgetIds,
    categoryIds: f.categoryIds,
    transactionType: f.transactionType,
    minAmount: f.minAmount,
    maxAmount: f.maxAmount,
    fromDate: f.fromDate,
    toDate: f.toDate,
    pageNumber: f.pageNumber,
    pageSize: f.pageSize
  });

/* Mapper for /budgets/{id}/transactions */
export const mapToBudgetParams = (f: UnifiedTransactionFilters): GetBudgetTransactionsParams => 
  clean({
    walletIds: f.walletIds,
    categoryIds: f.categoryIds,
    minAmount: f.minAmount,
    maxAmount: f.maxAmount,
    fromDate: f.fromDate,
    toDate: f.toDate, // Note: Ensure toDate is handled based on Orval model
    pageNumber: f.pageNumber,
    pageSize: f.pageSize
  });

/* Mapper for /categories/{id}/transactions */
export const mapToCategoryParams = (f: UnifiedTransactionFilters): GetCategoryTransactionsParams => 
  clean({
    walletIds: f.walletIds,
    budgetIds: f.budgetIds,
    transactionType: f.transactionType,
    fromDate: f.fromDate,
    toDate: f.toDate,
    pageNumber: f.pageNumber,
    pageSize: f.pageSize
  });