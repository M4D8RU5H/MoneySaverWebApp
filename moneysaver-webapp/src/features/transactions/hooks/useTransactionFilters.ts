// src/features/transactions/hooks/useTransactionFilters.ts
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
import { DateRangePreset } from "@/utils"; // Import DateRangePreset

const filterParsers = {
  walletIds: parseAsArrayOf(parseAsString).withDefault([]),
  budgetIds: parseAsArrayOf(parseAsString).withDefault([]),
  categoryIds: parseAsArrayOf(parseAsString).withDefault([]),
  transactionType: parseAsString, 
  minAmount: parseAsFloat,
  maxAmount: parseAsFloat,
  fromDate: parseAsString,
  toDate: parseAsString,
  // ZMIANA: Domyślnie last30days
  range: parseAsString.withDefault(DateRangePreset.Last30Days.toLowerCase()), 
  // ZMIANA: Domyślnie presets
  dateMode: parseAsString.withDefault('presets'),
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

  const filters = useMemo(() => {
    const result = {} as Record<string, any>;
    (Object.keys(filterParsers) as FilterKeys[]).forEach((key) => {
      const namespacedKey = keys[key];
      // nuqs zwraca wartość domyślną z definicji parsera, jeśli w URL jest null
      result[key] = queryState[namespacedKey] ?? (filterParsers[key] as any).defaultValue;
    });
    return result as UnifiedTransactionFilters;
  }, [queryState, keys]);

  const setFilters = (values: Partial<UnifiedTransactionFilters>, options?: Options) => {
    const updates = { ...values } as Record<string, any>;
    
    const newType = updates.transactionType ? String(updates.transactionType).toLowerCase() : undefined;
    const oldType = filters.transactionType ? String(filters.transactionType).toLowerCase() : undefined;
    const incomeValue = String(TransactionType.Income).toLowerCase();

    if (newType !== undefined && newType !== oldType) {
      updates.categoryIds = undefined;
      if (newType === incomeValue) {
        updates.budgetIds = undefined;
      }
    }

    const namespacedValues = Object.entries(updates).reduce((acc, [key, val]) => {
      const namespacedKey = keys[key as FilterKeys];
      if (namespacedKey) {
        acc[namespacedKey] = val === undefined ? null : val;
      }
      return acc;
    }, {} as Record<string, any>);

    if (!updates.pageNumber) {
      namespacedValues[keys['pageNumber']] = 1;
    }

    setQueryState(namespacedValues, options);
  };

  const resetFilters = () => {
    // Przy resetowaniu chcemy wrócić do wartości domyślnych zdefiniowanych w parserach
    // nuqs obsłuży to automatycznie, jeśli ustawimy null
    const resetValues = Object.values(keys).reduce((acc, namespacedKey) => {
      acc[namespacedKey] = null;
      return acc;
    }, {} as Record<string, any>);
    setQueryState(resetValues);
  };

  return { filters, setFilters, resetFilters };
};