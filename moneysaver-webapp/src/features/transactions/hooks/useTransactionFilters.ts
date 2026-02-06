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
type FilterValues = {
  [K in FilterKeys]: ReturnType<typeof filterParsers[K]['parseServerSide']>
};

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

  const filters: FilterValues = useMemo(() => {
    return Object.keys(filterParsers).reduce((acc, key) => {
      // @ts-ignore
      acc[key] = queryState[keys[key as FilterKeys]];
      return acc;
    }, {} as FilterValues);
  }, [queryState, keys]);

  const setFilters = (values: Partial<FilterValues>, options?: Options) => {
    const namespacedValues = Object.entries(values).reduce((acc, [key, val]) => {
      acc[keys[key as FilterKeys]] = val;
      return acc;
    }, {} as Record<string, any>);

    setQueryState((prev) => ({ ...prev, ...namespacedValues, [keys['pageNumber']]: 1 }), options);
  };

  return { filters, setFilters, resetFilters: () => setQueryState(null) };
};