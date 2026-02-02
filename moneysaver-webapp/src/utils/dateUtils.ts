/**
 * Formats a Date object to a local ISO-style date string (YYYY-MM-DD).
 * Avoids UTC shifts from toISOString().
 * * @param date The date to format
 * @returns A string in YYYY-MM-DD format
 */
export const toLocalISODate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  
  return `${year}-${month}-${day}`;
};

/**
 * Returns a range of dates for the last N days.
 * * @param days Number of days back from now
 * @returns An object containing fromDate and toDate strings
 */
export const getLastDaysRange = (days: number) => {
  const toDate = new Date();
  const fromDate = new Date();
  fromDate.setDate(toDate.getDate() - days);

  return {
    fromDate: toLocalISODate(fromDate),
    toDate: toLocalISODate(toDate),
  };
};