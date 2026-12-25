import { DATE_ONLY } from "./dataTable/constants.js";
import { asDate } from "./dataTableUtils.js";

export function formatPublishedAt(publishedAt: string | undefined, locale = "en-US"): string | undefined {
  if (!publishedAt) return undefined;

  const isDateOnly = DATE_ONLY.test(publishedAt);
  const date = isDateOnly ? asDate(publishedAt) : new Date(publishedAt);
  if (date === undefined || Number.isNaN(date.valueOf())) return undefined;

  const options: Intl.DateTimeFormatOptions = {
    month: "short",
    year: "numeric",
    ...(isDateOnly && { timeZone: "UTC" }),
  };
  try {
    return new Intl.DateTimeFormat(locale, options).format(date);
  } catch {
    return new Intl.DateTimeFormat("en-US", options).format(date);
  }
}
