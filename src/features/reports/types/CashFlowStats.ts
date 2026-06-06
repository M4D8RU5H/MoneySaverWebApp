import { type StatMetric } from '@/features/common';

export interface CashFlowStats {
  income: StatMetric;
  expense: StatMetric;
  net: StatMetric;
  currencySymbol: string;
}