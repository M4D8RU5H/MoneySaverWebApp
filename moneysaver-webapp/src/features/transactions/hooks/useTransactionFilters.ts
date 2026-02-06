// features/transactions/hooks/useTransactionFilters.ts
import { 
  useQueryStates, 
  parseAsArrayOf, 
  parseAsString, 
  parseAsInteger, 
  parseAsFloat,
  type Options 
} from "nuqs";
import { useMemo } from "react";

// 1. Define base parsers separately to reuse them
const filterParsers = {
  walletIds: parseAsArrayOf(parseAsString).withDefault([]),
  budgetIds: parseAsArrayOf(parseAsString).withDefault([]),
  categoryIds: parseAsArrayOf(parseAsString).withDefault([]),
  transactionType: parseAsString,
  minAmount: parseAsFloat,
  maxAmount: parseAsFloat,
  fromDate: parseAsString,
  toDate: parseAsString,
  dateMode: parseAsString.withDefault('range'),
  pageNumber: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(20),
};

// Helper type for standard filter keys
type FilterKeys = keyof typeof filterParsers;
type FilterValues = {
  [K in FilterKeys]: ReturnType<typeof filterParsers[K]['parseServerSide']>
};

export const useTransactionFilters = (keyPrefix: string = '') => {
  // 2. Generate dynamic schema based on prefix
  // e.g. if prefix is "modal", keys become "modal_walletIds", etc.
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

  // 3. Initialize nuqs with the namespaced schema
  const [queryState, setQueryState] = useQueryStates(schema, {
    shallow: true,
    history: 'replace',
  });

  // 4. Map namespaced query state back to standard keys for easier consumption in UI
  const filters: FilterValues = useMemo(() => {
    return Object.keys(filterParsers).reduce((acc, key) => {
      // @ts-ignore - dynamic access
      acc[key] = queryState[keys[key as FilterKeys]];
      return acc;
    }, {} as FilterValues);
  }, [queryState, keys]);

  const setFilter = <K extends FilterKeys>(
    key: K, 
    value: FilterValues[K] | null,
    options?: Options
  ) => {
    // Determine the actual key in URL (with prefix)
    const urlKey = keys[key];
    const pageUrlKey = keys['pageNumber'];

    setQueryState((prev) => ({
      ...prev,
      [urlKey]: value,
      [pageUrlKey]: 1 // Reset pagination for this specific scope
    }), options);
  };

  const resetFilters = () => {
    // Passing null to setQueryState clears only the keys defined in the current schema
    setQueryState(null); 
  };

  return { 
    filters, 
    setFilter, 
    resetFilters 
  };
};