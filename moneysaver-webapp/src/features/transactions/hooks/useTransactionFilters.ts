"use client";

import { 
  useQueryStates, 
  parseAsArrayOf, 
  parseAsString, 
  parseAsInteger, 
  parseAsFloat,
  type Options 
} from "nuqs";
import { useMemo } from "react";
import type { UnifiedTransactionFilters } from "../types/filters";
import { TransactionType } from "@/api/generated/models";

const filterParsers = {
  walletIds: parseAsArrayOf(parseAsString).withDefault([]),
  budgetIds: parseAsArrayOf(parseAsString).withDefault([]),
  categoryIds: parseAsArrayOf(parseAsString).withDefault([]),
  transactionType: parseAsString, 
  minAmount: parseAsFloat,
  maxAmount: parseAsFloat,
  fromDate: parseAsString,
  toDate: parseAsString,
  range: parseAsString, 
  dateMode: parseAsString.withDefault('range'),
  pageNumber: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(20),
};

type FilterKeys = keyof typeof filterParsers;

export const useTransactionFilters = (keyPrefix: string = '') => {
  const { schema, keys } = useMemo(() => {
    const p = keyPrefix ? `${keyPrefix}_` : '';
    const generatedKeys = Object.keys(filterParsers).reduce((acc, key) => {
      acc[key as FilterKeys] = `${p}${key}`;
      return acc;
    }, {} as Record<FilterKeys, string>);

    const generatedSchema = Object.entries(filterParsers).reduce((acc, [key, parser]) => {
      acc[`${p}${key}`] = parser;
      return acc;
    }, {} as Record<string, any>);

    return { schema: generatedSchema, keys: generatedKeys };
  }, [keyPrefix]);

  const [queryState, setQueryState] = useQueryStates(schema, {
    shallow: true,
    history: 'replace',
  });

  // POPRAWKA ODCZYTU: Bezpośrednie mapowanie z queryState
  const filters = useMemo(() => {
    const result = {} as Record<string, any>;
    (Object.keys(filterParsers) as FilterKeys[]).forEach((key) => {
      const namespacedKey = keys[key];
      // nuqs przechowuje stan pod pełnym kluczem (np. report_range)
      result[key] = queryState[namespacedKey] ?? (filterParsers[key] as any).defaultValue;
    });
    return result as UnifiedTransactionFilters;
  }, [queryState, keys]);

  const setFilters = (values: Partial<UnifiedTransactionFilters>, options?: Options) => {
    const updates = { ...values } as Record<string, any>;
    
    // Normalizacja typów do porównania
    const newType = updates.transactionType ? String(updates.transactionType).toLowerCase() : undefined;
    const oldType = filters.transactionType ? String(filters.transactionType).toLowerCase() : undefined;
    const incomeValue = String(TransactionType.Income).toLowerCase();

    if (newType !== undefined && newType !== oldType) {
      updates.categoryIds = undefined;
      if (newType === incomeValue) {
        updates.budgetIds = undefined;
      }
    }

    // Mapowanie updatów na klucze z prefixem
    const namespacedValues = Object.entries(updates).reduce((acc, [key, val]) => {
      const namespacedKey = keys[key as FilterKeys];
      if (namespacedKey) {
        acc[namespacedKey] = val === undefined ? null : val;
      }
      return acc;
    }, {} as Record<string, any>);

    // Jeśli zmieniamy filtry (a nie samą stronę), resetujemy do 1
    if (!updates.pageNumber) {
      namespacedValues[keys['pageNumber']] = 1;
    }

    setQueryState(namespacedValues, options);
  };

  const resetFilters = () => {
    const resetValues = Object.values(keys).reduce((acc, namespacedKey) => {
      acc[namespacedKey] = null;
      return acc;
    }, {} as Record<string, any>);
    setQueryState(resetValues);
  };

  return { filters, setFilters, resetFilters };
};