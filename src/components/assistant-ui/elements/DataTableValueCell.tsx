import { IconSlot } from "../../IconSlot.js";
import { AnalyticsLink } from "../../analytics/AnalyticsLink.js";
import type { JSX } from "react";
import { ArrowDownIcon, ArrowRightIcon, ArrowUpIcon } from "lucide-react";
import type { IDataTableColumn, DataTableRow } from "../utils/dataTable/types.js";
import { cn } from "../../../utils/cn.js";
import { safeHref } from "../utils/href.js";
import { DATE_ONLY } from "../utils/dataTable/constants.js";
import {
  isEmpty,
  textValue,
  numericValue,
  formatted,
  numberOptions,
  withUnit,
  fractionDigits,
  asDate,
  relativeDate,
} from "../utils/dataTableUtils.js";
import { Badge } from "../../Badge.js";
export function DataTableValueCell({ column, row, locale, relativeTo }: IDataTableValueCellProps): JSX.Element {
  const value = row[column.key];
  if (isEmpty(value) || (Array.isArray(value) && value.length === 0))
    return <span className="text-muted-foreground">none</span>;
  const format = column.format ?? { kind: "text" as const };
  if (format.kind === "number") {
    const number = numericValue(value);
    if (number === undefined) return <>{textValue(value)}</>;
    const content = formatted(value, () =>
      new Intl.NumberFormat(locale, numberOptions(format.decimals, format.compact === true)).format(number),
    );
    return <>{withUnit(content, format.unit)}</>;
  }
  if (format.kind === "currency") {
    const number = numericValue(value);
    if (number === undefined) return <>{textValue(value)}</>;
    return (
      <>
        {formatted(value, () =>
          new Intl.NumberFormat(locale, {
            style: "currency",
            currency: format.currency,
            ...numberOptions(format.decimals, format.compact === true),
          }).format(number),
        )}
      </>
    );
  }
  if (format.kind === "percent") {
    const number = numericValue(value);
    if (number === undefined) return <>{textValue(value)}</>;
    return (
      <>
        {formatted(value, () =>
          new Intl.NumberFormat(locale, {
            style: "percent",
            ...fractionDigits(format.decimals),
          }).format(format.basis === "unit" ? number / 100 : number),
        )}
      </>
    );
  }
  if (format.kind === "delta") {
    const number = numericValue(value);
    if (number === undefined) return <>{textValue(value)}</>;
    const [DirectionIcon, direction] =
      number > 0
        ? ([ArrowUpIcon, "Up"] as const)
        : number < 0
          ? ([ArrowDownIcon, "Down"] as const)
          : ([ArrowRightIcon, "No change"] as const);
    const good = number === 0 || number > 0 === (format.upIsGood ?? true);
    const content = formatted(value, () =>
      new Intl.NumberFormat(locale, {
        signDisplay: "never",
        ...fractionDigits(format.decimals),
      }).format(number),
    );
    return (
      <span
        className={cn(
          "whitespace-nowrap",
          number === 0 ? "text-muted-foreground" : good ? "text-success" : "text-destructive",
        )}
      >
        {/* The number carries no sign, so the icon names the direction. It sits in the text, whose baseline the cell keeps. */}
        <IconSlot className="me-1 w-auto">
          <DirectionIcon role="img" aria-label={direction} className="size-3.5" />
        </IconSlot>
        {withUnit(content, format.unit)}
      </span>
    );
  }
  if (format.kind === "date") {
    const date = asDate(value);
    if (!date) return <>{textValue(value)}</>;
    const style = format.style ?? "date";
    const content = formatted(value, () =>
      style === "relative" && relativeTo !== undefined
        ? relativeDate(date, locale, relativeTo)
        : new Intl.DateTimeFormat(
            locale,
            style === "datetime"
              ? { dateStyle: "medium", timeStyle: "short" }
              : {
                  dateStyle: "medium",
                  ...((style === "relative" && relativeTo === undefined) ||
                  (typeof value === "string" && DATE_ONLY.test(value))
                    ? { timeZone: "UTC" }
                    : {}),
                },
          ).format(date),
    );
    return <span title={date.toISOString()}>{content}</span>;
  }
  if (format.kind === "boolean") {
    if (typeof value !== "boolean") return <>{textValue(value)}</>;
    return <>{value ? (format.trueLabel ?? "Yes") : (format.falseLabel ?? "No")}</>;
  }
  if (format.kind === "link") {
    const hrefValue = format.hrefKey ? row[format.hrefKey] : value;
    const href = safeHref(typeof hrefValue === "string" ? hrefValue : undefined);
    if (!href) return <>{textValue(value)}</>;
    const external = /^https?:/.test(href);
    return external ? (
      <AnalyticsLink
        component="DataTableValueCell"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-xs underline underline-offset-2"
      >
        {textValue(value)}
        <span className="sr-only"> (opens in a new tab)</span>
      </AnalyticsLink>
    ) : (
      <AnalyticsLink component="DataTableValueCell" href={href} className="rounded-xs underline underline-offset-2">
        {textValue(value)}
      </AnalyticsLink>
    );
  }
  if (format.kind === "badge") {
    const tone = format.tones?.[textValue(value)] ?? "neutral";
    return (
      <Badge variant={tone === "danger" ? "destructive" : tone === "neutral" ? "secondary" : tone}>
        {textValue(value)}
      </Badge>
    );
  }
  if (format.kind === "list" && Array.isArray(value)) {
    const max = Math.max(0, Math.floor(format.max ?? value.length));
    const shown = value.slice(0, max);
    return (
      <span className="flex flex-wrap items-center gap-1">
        {shown.map((item, index) => (
          <Badge key={index} variant="secondary">
            {item}
          </Badge>
        ))}
        {value.length > shown.length ? (
          <span className="text-muted-foreground ps-0.5 text-sm">+{value.length - shown.length}</span>
        ) : null}
      </span>
    );
  }
  return <>{textValue(value)}</>;
}
interface IDataTableValueCellProps {
  column: IDataTableColumn;
  row: DataTableRow;
  locale: string;
  relativeTo: number | undefined;
}
