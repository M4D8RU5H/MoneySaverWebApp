import { subDays, subMonths, format } from "date-fns";

export const DateRangePreset = {
  LastWeek: 'lastweek',       
  LastMonth: 'lastmonth',     
  Last3Months: 'last3months',
  Last6Months: 'last6months',
  Last12Months: 'last12months',
} as const;

export type DateRangePresetType = typeof DateRangePreset[keyof typeof DateRangePreset];

export const resolveDateRange = (preset: DateRangePresetType) => {
  const now = new Date();
  const fmt = (d: Date) => format(d, "yyyy-MM-dd");

  switch (preset) {
    case DateRangePreset.LastWeek:
      return { fromDate: fmt(subDays(now, 7)), toDate: fmt(now) };
    case DateRangePreset.LastMonth:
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