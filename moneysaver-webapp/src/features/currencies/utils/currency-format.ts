// features/currencies/types.ts lub bezpośrednio w utils
interface CurrencyInfo {
  symbol?: string | null;
  symbolPosition?: string | null;
}

/**
 * Formats a numeric value into a currency string.
 * Handles potential null values from API contracts.
 */
export const formatCurrency = (
  amount: number,
  currency?: CurrencyInfo
): string => {
  const symbol = currency?.symbol ?? '';
  const isBefore = currency?.symbolPosition === 'Before';

  const formattedNumber = amount.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return isBefore 
    ? `${symbol}${formattedNumber}` 
    : `${formattedNumber} ${symbol}`.trim();
};