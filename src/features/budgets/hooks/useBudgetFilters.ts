"use client";

import { 
  useQueryStates, 
  parseAsString, 
  parseAsInteger,
  type Options 
} from "nuqs";
import { useMemo } from "react";
import { BudgetStatus } from "@/api/generated/models";
import { DateRangePreset, resolveDateRange } from "@/utils";

// Definiujemy interfejs, aby setFilters wiedziało o wszystkich polach
export interface BudgetFilters {
  fromDate: string | undefined;
  toDate: string | undefined;
  status: BudgetStatus | undefined;
  range: string;
  dateMode: DateMode;
  pageNumber: number;
  pageSize: number;
  rawStatus: string;
}

type DateMode = "month" | "presets" | "range";

const filterParsers = {
  fromDate: parseAsString,
  toDate: parseAsString,
  status: parseAsString,
  range: parseAsString.withDefault(DateRangePreset.Last30Days.toLowerCase()), 
  dateMode: parseAsString.withDefault('presets'),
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
    // result zbiera wszystkie wartości z parserów (nuqs)
    const result = {} as any;
    (Object.keys(filterParsers) as FilterKeys[]).forEach((key) => {
      const namespacedKey = keys[key];
      result[key] = queryState[namespacedKey] ?? (filterParsers[key] as any).defaultValue;
    });

    // Logika naprawcza dla dat
    if (!result.fromDate || !result.toDate) {
      const presetValue = Object.values(DateRangePreset).find(
        (v) => v.toLowerCase() === String(result.range).toLowerCase()
      );
      const resolved = resolveDateRange((presetValue as any) || DateRangePreset.Last30Days);
      result.fromDate = resolved.fromDate;
      result.toDate = resolved.toDate;
    }

    const rawStatus = result.status;

    // Zwracamy pełny obiekt rzutowany na nasz interfejs
    return {
      ...result,
      status: rawStatus === 'all' 
        ? undefined 
        : (rawStatus as BudgetStatus) ?? BudgetStatus.Active,
      rawStatus: rawStatus ?? BudgetStatus.Active
    } as BudgetFilters;
  }, [queryState, keys]);

  const setFilters = (values: Partial<BudgetFilters>, options?: Options) => {
    const namespacedValues = Object.entries(values).reduce((acc, [key, val]) => {
      const namespacedKey = keys[key as FilterKeys];
      if (namespacedKey) {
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