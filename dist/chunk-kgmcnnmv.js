import {
  clamp
} from "./chunk-v8ks0cfq.js";

// src/components/assistant-ui/utils/dataTable/constants.ts
var ISO_DATE = /^\d{4}-\d{2}-\d{2}(?:T.*)?$/;
var DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

// src/components/assistant-ui/utils/dataTableUtils.ts
var isEmpty = (value) => value === null || value === undefined;
var textValue = (value) => Array.isArray(value) ? value.join(", ") : String(value);
var isCalendarDate = (value) => {
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  if (year === undefined || month === undefined || day === undefined) {
    return false;
  }
  if (month < 1 || month > 12 || day < 1)
    return false;
  const daysInMonth = month === 2 ? year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 29 : 28 : [4, 6, 9, 11].includes(month) ? 30 : 31;
  return day <= daysInMonth;
};
var asDate = (value) => {
  const timestamp = typeof value === "number" ? value : typeof value === "string" && ISO_DATE.test(value) && isCalendarDate(value) ? Date.parse(value) : Number.NaN;
  return Number.isNaN(timestamp) ? undefined : new Date(timestamp);
};
var fractionDigits = (decimals) => decimals === undefined || !Number.isFinite(decimals) ? {} : {
  minimumFractionDigits: Math.floor(clamp(decimals, 0, 20)),
  maximumFractionDigits: Math.floor(clamp(decimals, 0, 20))
};
var numberOptions = (decimals, compact) => ({
  notation: compact ? "compact" : "standard",
  ...fractionDigits(decimals)
});
var formatted = (value, format) => {
  try {
    return format();
  } catch {
    return textValue(value);
  }
};
var numericValue = (value) => typeof value === "number" && !Number.isNaN(value) ? value : undefined;
var relativeDate = (date, locale, relativeTo) => {
  const seconds = Math.round((date.getTime() - relativeTo) / 1000);
  const units = [
    ["year", 31536000],
    ["month", 2592000],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
    ["second", 1]
  ];
  const [unit, amount] = units.find(([, size]) => Math.abs(seconds) >= size) ?? ["second", 1];
  return new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(Math.round(seconds / amount), unit);
};
var relativeRefreshDelay = (columns, rows, now) => {
  const relativeKeys = columns.filter((column) => column.format?.kind === "date" && column.format.style === "relative").map((column) => column.key);
  const freshestAge = rows.reduce((minimum, row) => {
    for (const key of relativeKeys) {
      const date = asDate(row[key]);
      if (date)
        minimum = Math.min(minimum, Math.abs(now - date.getTime()));
    }
    return minimum;
  }, Number.POSITIVE_INFINITY);
  if (freshestAge < 60000)
    return 1000;
  if (freshestAge < 3600000)
    return 30000;
  if (freshestAge < 86400000)
    return 60000;
  if (freshestAge < 604800000)
    return 3600000;
  return 86400000;
};
var withUnit = (text, unit) => unit === undefined || unit === "" ? text : /^[%‰°]/.test(unit) ? `${text}${unit}` : `${text} ${unit}`;
var isNumeric = (format) => format?.kind === "number" || format?.kind === "currency" || format?.kind === "percent" || format?.kind === "delta";
var compareValues = (a, b, column, collator) => {
  if (isEmpty(a))
    return isEmpty(b) ? 0 : 1;
  if (isEmpty(b))
    return -1;
  if (column.format?.kind === "date") {
    const first = asDate(a);
    const second = asDate(b);
    if (first && second)
      return first.getTime() - second.getTime();
  }
  if (typeof a === "number" && typeof b === "number")
    return a - b;
  if (typeof a === "boolean" && typeof b === "boolean") {
    return Number(a) - Number(b);
  }
  if (Array.isArray(a) && Array.isArray(b))
    return a.length - b.length;
  return collator.compare(textValue(a), textValue(b));
};
var collatorFor = (locale) => {
  try {
    return new Intl.Collator(locale, { numeric: true, sensitivity: "base" });
  } catch {
    return new Intl.Collator("en-US", { numeric: true, sensitivity: "base" });
  }
};
var rowIdentifier = (row, key, index) => {
  const value = key === undefined ? undefined : row[key];
  return value === null || value === undefined ? index : textValue(value);
};

export { DATE_ONLY, isEmpty, textValue, asDate, fractionDigits, numberOptions, formatted, numericValue, relativeDate, relativeRefreshDelay, withUnit, isNumeric, compareValues, collatorFor, rowIdentifier };
