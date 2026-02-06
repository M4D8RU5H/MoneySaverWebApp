import { useGetSupportedCurrencies } from "@/api/generated/currencies/currencies";
import { type CurrencyListResponse, type CurrencyListItemResponse } from "@/api/generated/models";
import { type UseQueryResult } from "@tanstack/react-query";

export type UseSupportedCurrenciesResult = UseQueryResult<CurrencyListResponse, Error>;

export const useSupportedCurrencies = (
  options?: Parameters<typeof useGetSupportedCurrencies>[0]
): UseSupportedCurrenciesResult => {
  return useGetSupportedCurrencies({
    ...options,
    query: {
      ...options?.query,
      select: (data: CurrencyListResponse): CurrencyListResponse => ({
        ...data,
        currencies: (data.currencies ?? [])
          .filter((c): c is CurrencyListItemResponse & { code: string } => !!c.code)
          .sort((a, b) => {
            if (a.code === "PLN") return -1;
            if (b.code === "PLN") return 1;
            return a.code.localeCompare(b.code);
          }),
      }),
    },
  }) as UseSupportedCurrenciesResult;
};