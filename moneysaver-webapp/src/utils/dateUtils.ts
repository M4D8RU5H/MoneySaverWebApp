import { 
  subDays, 
  subMonths, 
  format, 
  startOfToday, 
  endOfToday,
  startOfWeek, 
  endOfWeek,
  startOfMonth, 
  endOfMonth,
  startOfYear,
  endOfYear
} from "date-fns";

export const toLocalISODate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  
  return `${year}-${month}-${day}`;
};

export const getLastDaysRange = (days: number) => {
  const toDate = new Date();
  const fromDate = new Date();
  fromDate.setDate(toDate.getDate() - days);

  return {
    fromDate: toLocalISODate(fromDate),
    toDate: toLocalISODate(toDate),
  };
};

export const DateRangePreset = {
  Today: 'today',
  ThisWeek: 'thisWeek',
  ThisMonth: 'thisMonth',
  ThisYear: 'thisYear',
  Last7Days: 'last7days',       
  Last30Days: 'last30days',     
  Last3Months: 'last3months',
  Last6Months: 'last6months',
  Last12Months: 'last12months',
} as const;

export type DateRangePresetType = typeof DateRangePreset[keyof typeof DateRangePreset];

export const resolveDateRange = (preset: DateRangePresetType) => {
  const now = new Date();
  const fmt = (d: Date) => format(d, "yyyy-MM-dd");

  switch (preset) {
    case DateRangePreset.Today:
      return { 
        fromDate: fmt(startOfToday()), 
        toDate: fmt(endOfToday()) 
      };
    case DateRangePreset.ThisWeek:
      return { 
        fromDate: fmt(startOfWeek(now, { weekStartsOn: 1 })), 
        toDate: fmt(endOfWeek(now, { weekStartsOn: 1 })) 
      };
    case DateRangePreset.ThisMonth:
      return { 
        fromDate: fmt(startOfMonth(now)), 
        toDate: fmt(endOfMonth(now)) 
      };
    case DateRangePreset.ThisYear:
      return { 
        fromDate: fmt(startOfYear(now)), 
        toDate: fmt(endOfYear(now)) 
      };
    case DateRangePreset.Last7Days:
      return { fromDate: fmt(subDays(now, 7)), toDate: fmt(endOfToday()) };
    case DateRangePreset.Last30Days:
      return { fromDate: fmt(subDays(now, 30)), toDate: fmt(endOfToday()) };
    case DateRangePreset.Last3Months:
      return { fromDate: fmt(subMonths(now, 3)), toDate: fmt(endOfToday()) };
    case DateRangePreset.Last6Months:
      return { fromDate: fmt(subMonths(now, 6)), toDate: fmt(endOfToday()) };
    case DateRangePreset.Last12Months:
      return { fromDate: fmt(subMonths(now, 12)), toDate: fmt(endOfToday()) };
    default:
      return { fromDate: undefined, toDate: undefined };
  }
};