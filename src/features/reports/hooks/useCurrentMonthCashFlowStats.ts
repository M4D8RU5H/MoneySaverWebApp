import { useMemo } from 'react';
import { useCashFlowTrendsReport  } from './useCashFlowTrendsReport';
import { type CashFlowStats } from '../types/CashFlowStats';
import { type StatMetric, type TrendDirection } from '@/features/common';

export const useCurrentMonthCashFlowStats = () => {
  const queryParams = useMemo(() => {
    const now = new Date();

    const fromDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const toDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const formatDate = (date: Date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    return {
      fromDate: formatDate(fromDate),
      toDate: formatDate(toDate),
      granularity: 'Monthly' as const
    };
  }, []);

  const { data, isLoading } = useCashFlowTrendsReport(queryParams);

  const calculateMetric = (
    currentVal: number, 
    previousVal: number, 
    symbol: string, 
    symbolPos: string
  ): StatMetric => {
    const diff = currentVal - previousVal;
    
    const percentage = previousVal !== 0 
      ? (diff / Math.abs(previousVal)) * 100 
      : (currentVal !== 0 ? 100 : 0);
    
    const trend: TrendDirection = percentage > 0 ? 'up' : percentage < 0 ? 'down' : 'neutral';

    const formattedValue = symbolPos === 'Before' 
      ? `${symbol}${currentVal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` 
      : `${currentVal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${symbol}`;

    return {
      value: currentVal,
      formattedValue,
      changePercentage: `${percentage > 0 ? '+' : ''}${percentage.toFixed(1)}%`,
      trend
    };
  };

  const stats = useMemo((): CashFlowStats | null => {
    const points = data?.points;
    if (!points || points.length === 0) return null;

    // Identify current and baseline periods from the trend points
    const current = points[points.length - 1];
    const previous = points.length > 1 ? points[points.length - 2] : null;
    
    const currency = data.currency;
    const symbol = currency?.symbol ?? '';
    const pos = currency?.symbolPosition ?? 'After';

    const curInc = current.income ?? 0;
    const curExp = current.expense ?? 0;
    const prevInc = previous?.income ?? 0;
    const prevExp = previous?.expense ?? 0;

    return {
      income: calculateMetric(curInc, prevInc, symbol, pos),
      expense: calculateMetric(curExp, prevExp, symbol, pos),
      net: calculateMetric(curInc - curExp, prevInc - prevExp, symbol, pos),
      currencySymbol: symbol
    };
  }, [data]);

  return { stats, isLoading };
};
