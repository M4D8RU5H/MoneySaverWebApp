import { useMemo } from "react";
import { useGetCurrencies } from "@/api/generated/currencies/currencies";

export interface CurrencyOption {
  value: string;
  label: string;
  symbol: string;
}

export const useSupportedCurrencies = () => {
  const { data, isLoading, error } = useGetCurrencies();

  const options = useMemo<CurrencyOption[]>(() => {
    const currencyList = data?.currencies ?? [];

    return currencyList
      .filter((c): c is typeof c & { code: string } => !!c.code) 
      .map((c) => ({
        value: c.code,
        label: `${c.code} - ${c.description ?? ""}`,
        symbol: c.symbol ?? "",
      }))
      .sort((a, b) => {
        if (a.value === "PLN") return -1;
        if (b.value === "PLN") return 1;
        return a.label.localeCompare(b.label);
      });
  }, [data]);

  return {
    options,
    isLoading,
    error,
    hasData: options.length > 0,
  };
};