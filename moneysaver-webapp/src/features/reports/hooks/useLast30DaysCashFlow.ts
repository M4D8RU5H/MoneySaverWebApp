import { useMemo } from 'react';
import { useGetCashFlowReport } from './useGetCashFlowReport';
import { getLastDaysRange, formatCurrency } from '@/utils';

export const useLast30DaysCashFlow = () => {
  // Obliczamy parametry raz przy montowaniu
  const queryParams = useMemo(() => getLastDaysRange(30), []);

  const { data, isLoading, error } = useGetCashFlowReport(queryParams);

  const summary = useMemo(() => {
    if (!data) return null;

    const { totalIncome = 0, totalExpense = 0, netCashFlow = 0, currency } = data;

    return {
      income: { 
        raw: totalIncome, 
        formatted: formatCurrency(totalIncome, currency) 
      },
      expense: { 
        raw: totalExpense, 
        formatted: formatCurrency(totalExpense, currency) 
      },
      net: { 
        raw: netCashFlow, 
        formatted: formatCurrency(netCashFlow, currency) 
      },
      currencySymbol: currency?.symbol ?? ''
    };
  }, [data]);

  return { summary, isLoading, error };
};