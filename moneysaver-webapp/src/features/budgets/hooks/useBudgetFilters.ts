"use client";

import { 
  useQueryStates, 
  parseAsString, 
  parseAsInteger,
  type Options 
} from "nuqs";
import { useMemo } from "react";
import { BudgetStatus } from "@/api/generated/models";

const filterParsers = {
  fromDate: parseAsString,
  toDate: parseAsString,
  // USUNIĘTO .withDefault tutaj, aby nuqs nie nadpisywało wartości 'all'
  status: parseAsString, 
  pageNumber: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(20),
};

type FilterKeys = keyof typeof filterParsers;

export const useBudgetFilters = (keyPrefix: string = '') => {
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
    const rawStatus = queryState[keys.status];

    return {
      fromDate: queryState[keys.fromDate] ?? undefined,
      toDate: queryState[keys.toDate] ?? undefined,
      // LOGIKA MAPOWANIA:
      // 1. Jeśli w URL jest "all" -> zwracamy undefined (API pobierze wszystko)
      // 2. Jeśli w URL nie ma nic (null) -> zwracamy domyślnie Active (pierwsze wejście)
      // 3. W innym przypadku zwracamy to co w URL (np. "Completed")
      status: rawStatus === 'all' 
        ? undefined 
        : (rawStatus as BudgetStatus) ?? BudgetStatus.Active,
      
      pageNumber: queryState[keys.pageNumber],
      pageSize: queryState[keys.pageSize],
      
      // DODATKOWE POLE DLA UI: informuje komponenty (np. Select), co jest faktycznie w URL
      // Jeśli URL jest pusty, traktujemy to jako 'Active'
      activeFilterTab: rawStatus ?? BudgetStatus.Active
    };
  }, [queryState, keys]);

  const setFilters = (values: Partial<typeof filters>, options?: Options) => {
    const namespacedValues = Object.entries(values).reduce((acc, [key, val]) => {
      const namespacedKey = keys[key as FilterKeys];
      if (namespacedKey) {
        // Jeśli ustawiamy status na undefined (opcja Wszystkie), wpisujemy 'all' do URL
        if (key === 'status' && val === undefined) {
          acc[namespacedKey] = 'all';
        } else {
          acc[namespacedKey] = val === undefined ? null : val;
        }
      }
      return acc;
    }, {} as Record<string, any>);

    if (values.pageNumber === undefined) {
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