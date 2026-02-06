"use client";

import { useTranslation } from "react-i18next";
import { useCurrencies } from "../hooks/useCurrencies"; // Assumed hook
import { CurrencyItem } from "./CurrencyItem";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export const CurrencyList = () => {
  const { t } = useTranslation("settings"); // Assuming 'settings' or 'common' namespace
  const { data, isLoading, isError } = useCurrencies();

  if (isLoading) return <CurrenciesListSkeleton />;
  if (isError) return <div className="p-4 text-destructive">{t("currencies.error_loading")}</div>;

  const currencies = data?.currencies ?? [];

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {currencies.map((currency) => (
        <CurrencyItem key={currency.code} currency={currency} />
      ))}
    </div>
  );
};

// Co-located Skeleton component
const CurrenciesListSkeleton = () => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {[1, 2, 3].map((i) => (
      <Card key={i} className="h-48 p-6 pl-10">
        <div className="space-y-6">
          <Skeleton className="size-16 rounded-2xl" />
          <div className="space-y-3">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-8 w-44" />
          </div>
        </div>
      </Card>
    ))}
  </div>
);