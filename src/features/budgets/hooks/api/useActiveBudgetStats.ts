import { useMemo } from 'react';
import { useActiveBudgetsSummary } from './useActiveBudgetsSummary';
import { formatCurrency } from '@/utils';
import { type StatMetric, type TrendDirection } from '@/features/common';

/**
 * Transforms active budgets summary into StatMetric.
 * Formats data as "spent / limit" ratio for dashboard visualization.
 */
export const useActiveBudgetStats = () => {
  const { data, isLoading } = useActiveBudgetsSummary();

  const stats = useMemo((): StatMetric | null => {
    if (!data) return null;

    const spent = data.totalSpentAmount ?? 0;
    const limit = data.totalLimit ?? 0;
    const percentage = data.totalSpentPercentage ?? 0;
    const currency = data.currency;

    // Trend mapping based on budget consumption thresholds
    let trend: TrendDirection = 'neutral';
    if (percentage < 50) {
      trend = 'up';
    } else if (percentage > 100) {
      trend = 'down';
    }

    // Main value focused on consumption ratio
    const formattedValue = `${formatCurrency(spent, currency)} / ${formatCurrency(limit, currency)}`;

    return {
      value: spent,
      formattedValue,
      changePercentage: `${percentage.toFixed(1)}%`,
      trend
    };
  }, [data]);

  return { stats, isLoading };
};