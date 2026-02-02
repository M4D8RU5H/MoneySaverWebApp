import { useMemo } from 'react';
import { useTotalBalance } from '@/features/wallets';
import { useLast30DaysCashFlow } from '@/features/reports/hooks/useLast30DaysCashFlow';
import { formatCurrency } from '@/utils';
import { type StatMetric, type TrendDirection } from '@/features/common';
import type { WalletTotalBalanceResponse } from '@/api/generated/models';

/**
 * Validates if response matches WalletTotalBalanceResponse structure
 */
const isBalanceResponse = (data: unknown): data is WalletTotalBalanceResponse => {
  return (
    typeof data === 'object' && 
    data !== null && 
    'totalBalance' in data
  );
};

/**
 * Calculates total balance stats and 30-day trend using back-calculation
 */
export const useTotalBalanceStats = () => {
  const { data, isLoading: isBalanceLoading } = useTotalBalance();
  const { summary: cashFlow30d, isLoading: isCashFlowLoading } = useLast30DaysCashFlow();

  const stats = useMemo((): StatMetric | null => {
    if (!isBalanceResponse(data) || !cashFlow30d) return null;

    const currentBalance = data.totalBalance ?? 0;
    const netChange = cashFlow30d.net.raw;
    
    // Determine historical baseline (30 days ago)
    const previousBalance = currentBalance - netChange;

    // Calculate percentage change relative to baseline
    let percentage = 0;
    if (previousBalance !== 0) {
      percentage = (netChange / Math.abs(previousBalance)) * 100;
    } else if (currentBalance !== 0) {
      percentage = currentBalance > 0 ? 100 : -100;
    }

    // Determine trend direction with float precision margin
    const trend: TrendDirection = 
      percentage > 0.01 ? 'up' : 
      percentage < -0.01 ? 'down' : 'neutral';

    return {
      value: currentBalance,
      formattedValue: formatCurrency(currentBalance, data.currency),
      changePercentage: `${percentage > 0 ? '+' : ''}${percentage.toFixed(1)}%`,
      trend
    };
  }, [data, cashFlow30d]);

  return {
    stats,
    isLoading: isBalanceLoading || isCashFlowLoading
  };
};