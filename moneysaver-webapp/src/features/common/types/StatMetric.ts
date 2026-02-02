export type TrendDirection = 'up' | 'down' | 'neutral';

export interface StatMetric {
  value: number;
  formattedValue: string;
  changePercentage: string;
  trend: TrendDirection;
}