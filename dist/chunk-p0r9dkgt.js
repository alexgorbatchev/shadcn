import {
  DATE_ONLY,
  asDate
} from "./chunk-kgmcnnmv.js";

// src/components/assistant-ui/utils/formatPublishedAt.ts
function formatPublishedAt(publishedAt, locale = "en-US") {
  if (!publishedAt)
    return;
  const isDateOnly = DATE_ONLY.test(publishedAt);
  const date = isDateOnly ? asDate(publishedAt) : new Date(publishedAt);
  if (date === undefined || Number.isNaN(date.valueOf()))
    return;
  const options = {
    month: "short",
    year: "numeric",
    ...isDateOnly && { timeZone: "UTC" }
  };
  try {
    return new Intl.DateTimeFormat(locale, options).format(date);
  } catch {
    return new Intl.DateTimeFormat("en-US", options).format(date);
  }
}

export { formatPublishedAt };
