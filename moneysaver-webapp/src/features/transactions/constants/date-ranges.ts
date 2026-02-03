import { 
  subDays, 
  subMonths, 
  format, 
  startOfToday, 
  startOfWeek, 
  startOfMonth, 
  startOfYear 
} from "date-fns";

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
      return { fromDate: fmt(startOfToday()), toDate: fmt(now) };
    case DateRangePreset.ThisWeek:
      return { fromDate: fmt(startOfWeek(now, { weekStartsOn: 1 })), toDate: fmt(now) };
    case DateRangePreset.ThisMonth:
      return { fromDate: fmt(startOfMonth(now)), toDate: fmt(now) };
    case DateRangePreset.ThisYear:
      return { fromDate: fmt(startOfYear(now)), toDate: fmt(now) };
    case DateRangePreset.Last7Days:
      return { fromDate: fmt(subDays(now, 7)), toDate: fmt(now) };
    case DateRangePreset.Last30Days:
      return { fromDate: fmt(subDays(now, 30)), toDate: fmt(now) };
    case DateRangePreset.Last3Months:
      return { fromDate: fmt(subMonths(now, 3)), toDate: fmt(now) };
    case DateRangePreset.Last6Months:
      return { fromDate: fmt(subMonths(now, 6)), toDate: fmt(now) };
    case DateRangePreset.Last12Months:
      return { fromDate: fmt(subMonths(now, 12)), toDate: fmt(now) };
    default:
      return { fromDate: undefined, toDate: undefined };
  }
};