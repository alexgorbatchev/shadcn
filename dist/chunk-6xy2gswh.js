import {
  useIsomorphicLayoutEffect
} from "./chunk-1wz92wgg.js";
import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  IconSlot2
} from "./chunk-hf8tp1xr.js";
import {
  AnalyticsLink
} from "./chunk-fx9a02f4.js";
import {
  Badge2
} from "./chunk-y9ggfthm.js";
import {
  Button2
} from "./chunk-9b8pb1x0.js";
import {
  TableSortButton
} from "./chunk-0bxyt5pz.js";
import {
  MenuPopup,
  MenuItem2,
  MenuSeparator2
} from "./chunk-12nqdhta.js";
import {
  DropdownMenu2,
  DropdownMenuTrigger2
} from "./chunk-v52w9cpw.js";
import {
  Table2,
  TableHeader2,
  TableBody2,
  TableRow2,
  TableHead2,
  TableCell2,
  TableCaption2
} from "./chunk-a90g1v5c.js";
import {
  DATE_ONLY,
  isEmpty,
  textValue,
  asDate,
  fractionDigits,
  numberOptions,
  formatted,
  numericValue,
  relativeDate,
  relativeRefreshDelay,
  withUnit,
  isNumeric,
  compareValues,
  collatorFor,
  rowIdentifier
} from "./chunk-kgmcnnmv.js";
import {
  safeHref
} from "./chunk-xhtsnwnb.js";
import {
  paper
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/DataTable.tsx
import { useEffect, useState } from "react";
import { ArrowDownIcon as ArrowDownIcon2, ArrowDownUpIcon, ArrowUpIcon as ArrowUpIcon2, Undo2Icon } from "lucide-react";

// src/components/assistant-ui/elements/DataTableValueCell.tsx
import { ArrowDownIcon, ArrowRightIcon, ArrowUpIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function DataTableValueCell({ column, row, locale, relativeTo }) {
  const value = row[column.key];
  if (isEmpty(value) || Array.isArray(value) && value.length === 0)
    return /* @__PURE__ */ jsx("span", {
      className: "text-muted-foreground",
      children: "none"
    });
  const format = column.format ?? { kind: "text" };
  if (format.kind === "number") {
    const number = numericValue(value);
    if (number === undefined)
      return /* @__PURE__ */ jsx(Fragment, {
        children: textValue(value)
      });
    const content = formatted(value, () => new Intl.NumberFormat(locale, numberOptions(format.decimals, format.compact === true)).format(number));
    return /* @__PURE__ */ jsx(Fragment, {
      children: withUnit(content, format.unit)
    });
  }
  if (format.kind === "currency") {
    const number = numericValue(value);
    if (number === undefined)
      return /* @__PURE__ */ jsx(Fragment, {
        children: textValue(value)
      });
    return /* @__PURE__ */ jsx(Fragment, {
      children: formatted(value, () => new Intl.NumberFormat(locale, {
        style: "currency",
        currency: format.currency,
        ...numberOptions(format.decimals, format.compact === true)
      }).format(number))
    });
  }
  if (format.kind === "percent") {
    const number = numericValue(value);
    if (number === undefined)
      return /* @__PURE__ */ jsx(Fragment, {
        children: textValue(value)
      });
    return /* @__PURE__ */ jsx(Fragment, {
      children: formatted(value, () => new Intl.NumberFormat(locale, {
        style: "percent",
        ...fractionDigits(format.decimals)
      }).format(format.basis === "unit" ? number / 100 : number))
    });
  }
  if (format.kind === "delta") {
    const number = numericValue(value);
    if (number === undefined)
      return /* @__PURE__ */ jsx(Fragment, {
        children: textValue(value)
      });
    const [DirectionIcon, direction] = number > 0 ? [ArrowUpIcon, "Up"] : number < 0 ? [ArrowDownIcon, "Down"] : [ArrowRightIcon, "No change"];
    const good = number === 0 || number > 0 === (format.upIsGood ?? true);
    const content = formatted(value, () => new Intl.NumberFormat(locale, {
      signDisplay: "never",
      ...fractionDigits(format.decimals)
    }).format(number));
    return /* @__PURE__ */ jsxs("span", {
      className: cn2("whitespace-nowrap", number === 0 ? "text-muted-foreground" : good ? "text-success" : "text-destructive"),
      children: [
        /* @__PURE__ */ jsx(IconSlot2, {
          className: "me-1 w-auto",
          children: /* @__PURE__ */ jsx(DirectionIcon, {
            role: "img",
            "aria-label": direction,
            className: "size-3.5"
          })
        }),
        withUnit(content, format.unit)
      ]
    });
  }
  if (format.kind === "date") {
    const date = asDate(value);
    if (!date)
      return /* @__PURE__ */ jsx(Fragment, {
        children: textValue(value)
      });
    const style = format.style ?? "date";
    const content = formatted(value, () => style === "relative" && relativeTo !== undefined ? relativeDate(date, locale, relativeTo) : new Intl.DateTimeFormat(locale, style === "datetime" ? { dateStyle: "medium", timeStyle: "short" } : {
      dateStyle: "medium",
      ...style === "relative" && relativeTo === undefined || typeof value === "string" && DATE_ONLY.test(value) ? { timeZone: "UTC" } : {}
    }).format(date));
    return /* @__PURE__ */ jsx("span", {
      title: date.toISOString(),
      children: content
    });
  }
  if (format.kind === "boolean") {
    if (typeof value !== "boolean")
      return /* @__PURE__ */ jsx(Fragment, {
        children: textValue(value)
      });
    return /* @__PURE__ */ jsx(Fragment, {
      children: value ? format.trueLabel ?? "Yes" : format.falseLabel ?? "No"
    });
  }
  if (format.kind === "link") {
    const hrefValue = format.hrefKey ? row[format.hrefKey] : value;
    const href = safeHref(typeof hrefValue === "string" ? hrefValue : undefined);
    if (!href)
      return /* @__PURE__ */ jsx(Fragment, {
        children: textValue(value)
      });
    const external = /^https?:/.test(href);
    return external ? /* @__PURE__ */ jsxs(AnalyticsLink, {
      component: "DataTableValueCell",
      href,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "rounded-xs underline underline-offset-2",
      children: [
        textValue(value),
        /* @__PURE__ */ jsx("span", {
          className: "sr-only",
          children: " (opens in a new tab)"
        })
      ]
    }) : /* @__PURE__ */ jsx(AnalyticsLink, {
      component: "DataTableValueCell",
      href,
      className: "rounded-xs underline underline-offset-2",
      children: textValue(value)
    });
  }
  if (format.kind === "badge") {
    const tone = format.tones?.[textValue(value)] ?? "neutral";
    return /* @__PURE__ */ jsx(Badge2, {
      variant: tone === "danger" ? "destructive" : tone === "neutral" ? "secondary" : tone,
      children: textValue(value)
    });
  }
  if (format.kind === "list" && Array.isArray(value)) {
    const max = Math.max(0, Math.floor(format.max ?? value.length));
    const shown = value.slice(0, max);
    return /* @__PURE__ */ jsxs("span", {
      className: "flex flex-wrap items-center gap-1",
      children: [
        shown.map((item, index) => /* @__PURE__ */ jsx(Badge2, {
          variant: "secondary",
          children: item
        }, index)),
        value.length > shown.length ? /* @__PURE__ */ jsxs("span", {
          className: "text-muted-foreground ps-0.5 text-sm",
          children: [
            "+",
            value.length - shown.length
          ]
        }) : null
      ]
    });
  }
  return /* @__PURE__ */ jsx(Fragment, {
    children: textValue(value)
  });
}

// src/components/assistant-ui/elements/DataTable.tsx
import { jsx as jsx2, jsxs as jsxs2, Fragment as Fragment2 } from "react/jsx-runtime";
function DataTable2({
  columns,
  rows,
  rowKey,
  caption,
  defaultSort,
  sort,
  onSortChange,
  locale = "en-US",
  emptyMessage = "No rows",
  relativeTo,
  ...props
}) {
  const [internalSort, setInternalSort] = useState(defaultSort ?? null);
  const [announcement, setAnnouncement] = useState("");
  const activeSort = sort === undefined ? internalSort : sort;
  const hasRelativeDates = columns.some((column) => column.format?.kind === "date" && column.format.style === "relative");
  const [now, setNow] = useState();
  useIsomorphicLayoutEffect(() => {
    if (relativeTo === undefined && hasRelativeDates)
      setNow(Date.now());
  }, [columns, rows, relativeTo, hasRelativeDates]);
  const relativeTime = relativeTo ?? now;
  const refreshDelay = relativeTo === undefined && hasRelativeDates && relativeTime !== undefined ? relativeRefreshDelay(columns, rows, relativeTime) : undefined;
  useEffect(() => {
    if (refreshDelay === undefined)
      return;
    const timeout = window.setTimeout(() => setNow(Date.now()), refreshDelay);
    return () => window.clearTimeout(timeout);
  }, [refreshDelay, relativeTime]);
  const sortColumn = columns.find((column) => column.key === activeSort?.key);
  const sortableColumns = columns.filter((column) => column.sortable !== false);
  const sortLabel = sortColumn && activeSort ? `${sortColumn.label} ${activeSort.direction === "asc" ? "ascending" : "descending"}` : undefined;
  const collator = collatorFor(locale);
  const indexedRows = rows.map((row, index) => ({ row, index }));
  const sortedRows = activeSort && sortColumn ? indexedRows.sort((a, b) => {
    const result = compareValues(a.row[sortColumn.key], b.row[sortColumn.key], sortColumn, collator);
    if (result === 0)
      return a.index - b.index;
    if (isEmpty(a.row[sortColumn.key]) || isEmpty(b.row[sortColumn.key])) {
      return result;
    }
    return activeSort.direction === "asc" ? result : -result;
  }) : indexedRows;
  const primaryColumn = columns.find((column) => column.priority === "primary") ?? columns[0];
  const updateSort = (next, label) => {
    if (sort === undefined)
      setInternalSort(next);
    setAnnouncement(next ? `Sorted by ${label}, ${next.direction === "asc" ? "ascending" : "descending"}` : "Sorting cleared");
    onSortChange?.(next);
  };
  const changeSort = (column) => {
    const next = activeSort?.key !== column.key ? { key: column.key, direction: "asc" } : activeSort.direction === "asc" ? { key: column.key, direction: "desc" } : null;
    updateSort(next, column.label);
  };
  return /* @__PURE__ */ jsxs2("div", {
    "data-testid": "DataTable",
    "data-slot": "data-table",
    "data-scroll": "none",
    className: cn2(paper, "@container w-full overflow-clip rounded-md text-sm"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs2(Table2, {
        className: "hidden w-full border-collapse @md:table",
        children: [
          caption ? /* @__PURE__ */ jsx2(TableCaption2, {
            className: "sr-only",
            children: caption
          }) : null,
          /* @__PURE__ */ jsx2(TableHeader2, {
            children: /* @__PURE__ */ jsx2(TableRow2, {
              children: columns.map((column) => {
                const direction = activeSort?.key === column.key ? activeSort.direction : undefined;
                const sortable = column.sortable !== false;
                return /* @__PURE__ */ jsx2(TableHead2, {
                  scope: "col",
                  ...direction ? {
                    "aria-sort": direction === "asc" ? "ascending" : "descending"
                  } : {},
                  style: column.width ? { width: column.width } : undefined,
                  textAlign: column.align ?? (isNumeric(column.format) ? "end" : "start"),
                  children: sortable ? /* @__PURE__ */ jsx2(TableSortButton, {
                    direction,
                    onClick: () => changeSort(column),
                    "aria-label": `Sort by ${column.label}`,
                    children: column.label
                  }) : column.label
                }, column.key);
              })
            })
          }),
          /* @__PURE__ */ jsx2(TableBody2, {
            children: sortedRows.length === 0 ? /* @__PURE__ */ jsx2(TableRow2, {
              children: /* @__PURE__ */ jsx2(TableCell2, {
                colSpan: Math.max(columns.length, 1),
                className: "text-center text-sm text-muted-foreground",
                children: /* @__PURE__ */ jsx2("span", {
                  role: "status",
                  children: emptyMessage
                })
              })
            }) : sortedRows.map(({ row, index }) => /* @__PURE__ */ jsx2(TableRow2, {
              children: columns.map((column) => /* @__PURE__ */ jsx2(TableCell2, {
                textAlign: column.align ?? (isNumeric(column.format) ? "end" : "start"),
                children: /* @__PURE__ */ jsx2(DataTableValueCell, {
                  column,
                  row,
                  locale,
                  relativeTo: relativeTime
                })
              }, column.key))
            }, rowIdentifier(row, rowKey, index)))
          })
        ]
      }),
      sortableColumns.length > 0 && /* @__PURE__ */ jsx2("div", {
        className: "flex border-b border-border px-panel-sm py-control-y @md:hidden",
        children: /* @__PURE__ */ jsxs2(DropdownMenu2, {
          children: [
            /* @__PURE__ */ jsxs2(DropdownMenuTrigger2, {
              render: /* @__PURE__ */ jsx2(Button2, {
                variant: "outline",
                size: "sm",
                truncate: true
              }),
              "aria-label": sortLabel ? `Sort rows: ${sortLabel}` : "Sort rows",
              children: [
                /* @__PURE__ */ jsx2(ArrowDownUpIcon, {
                  "data-icon": "inline-start",
                  "aria-hidden": "true"
                }),
                sortLabel ?? "Sort rows"
              ]
            }),
            /* @__PURE__ */ jsxs2(MenuPopup, {
              align: "start",
              "aria-label": "Sort rows",
              children: [
                sortableColumns.map((column) => {
                  const direction = activeSort?.key === column.key ? activeSort.direction : undefined;
                  const nextDirection = direction === "asc" ? "desc" : "asc";
                  const Icon = nextDirection === "asc" ? ArrowUpIcon2 : ArrowDownIcon2;
                  return /* @__PURE__ */ jsxs2(MenuItem2, {
                    "aria-description": nextDirection === "asc" ? "Sort ascending" : "Sort descending",
                    onClick: () => updateSort({ key: column.key, direction: nextDirection }, column.label),
                    children: [
                      /* @__PURE__ */ jsx2(Icon, {
                        "aria-hidden": "true"
                      }),
                      column.label
                    ]
                  }, column.key);
                }),
                sortColumn && /* @__PURE__ */ jsxs2(Fragment2, {
                  children: [
                    /* @__PURE__ */ jsx2(MenuSeparator2, {}),
                    /* @__PURE__ */ jsxs2(MenuItem2, {
                      onClick: () => updateSort(null),
                      children: [
                        /* @__PURE__ */ jsx2(Undo2Icon, {
                          "aria-hidden": "true"
                        }),
                        "Clear sorting"
                      ]
                    })
                  ]
                })
              ]
            })
          ]
        })
      }),
      /* @__PURE__ */ jsx2("ul", {
        "aria-label": "Rows",
        className: "space-y-control-gap p-panel-sm @md:hidden",
        children: sortedRows.length === 0 ? /* @__PURE__ */ jsx2("li", {
          className: "p-control-y text-center text-sm text-muted-foreground",
          children: /* @__PURE__ */ jsx2("span", {
            role: "status",
            children: emptyMessage
          })
        }) : sortedRows.map(({ row, index }) => /* @__PURE__ */ jsxs2("li", {
          className: "rounded-sm border border-border px-control-x py-control-y",
          children: [
            primaryColumn ? /* @__PURE__ */ jsx2("div", {
              className: "text-sm font-medium",
              children: /* @__PURE__ */ jsx2(DataTableValueCell, {
                column: primaryColumn,
                row,
                locale,
                relativeTo: relativeTime
              })
            }) : null,
            columns.length > 1 ? /* @__PURE__ */ jsx2("dl", {
              className: "mt-control-gap grid grid-cols-1 items-start gap-x-panel gap-y-control-gap text-sm @xs:grid-cols-2",
              children: columns.filter((column) => column.key !== primaryColumn?.key).map((column) => /* @__PURE__ */ jsxs2("div", {
                className: "flex min-w-0 flex-wrap items-baseline justify-between gap-x-2 @xs:last:odd:col-span-full",
                children: [
                  /* @__PURE__ */ jsx2("dt", {
                    className: "max-w-full wrap-break-word text-muted-foreground",
                    children: column.label
                  }),
                  /* @__PURE__ */ jsx2("dd", {
                    className: "ms-auto max-w-full text-end wrap-break-word tabular-nums",
                    children: /* @__PURE__ */ jsx2(DataTableValueCell, {
                      column,
                      row,
                      locale,
                      relativeTo: relativeTime
                    })
                  })
                ]
              }, column.key))
            }) : null
          ]
        }, rowIdentifier(row, rowKey, index)))
      }),
      /* @__PURE__ */ jsx2("p", {
        "aria-live": "polite",
        className: "sr-only",
        children: announcement
      })
    ]
  });
}

export { DataTable2 };
