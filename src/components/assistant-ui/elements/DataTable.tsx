import type { JSX } from "react";
import { useEffect, useState } from "react";
import { ArrowDownIcon, ArrowDownUpIcon, ArrowUpIcon, Undo2Icon } from "lucide-react";
import { useIsomorphicLayoutEffect } from "../hooks/useIsomorphicLayoutEffect.js";
import type { IDataTableProps, IDataTableSort, IDataTableColumn } from "../utils/dataTable/types.js";
import {
  relativeRefreshDelay,
  collatorFor,
  compareValues,
  isEmpty,
  rowIdentifier,
  isNumeric,
} from "../utils/dataTableUtils.js";
import { DataTableValueCell } from "./DataTableValueCell.js";
import { cn } from "../../../utils/cn.js";
import { paper } from "./constants.js";
import { TableSortButton } from "../../TableSortButton.js";
import { Button } from "../../Button.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../DropdownMenu.js";
import { Table, TableCaption, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../../Table.js";
export type {
  DataTableValue,
  DataTableRow,
  DataTableFormat,
  IDataTableColumn,
  IDataTableSort,
  IDataTableProps,
} from "../utils/dataTable/types.js";
export function DataTable({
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
}: IDataTableProps): JSX.Element {
  const [internalSort, setInternalSort] = useState<IDataTableSort | null>(defaultSort ?? null);
  const [announcement, setAnnouncement] = useState("");
  const activeSort = sort === undefined ? internalSort : sort;
  const hasRelativeDates = columns.some(
    (column) => column.format?.kind === "date" && column.format.style === "relative",
  );
  const [now, setNow] = useState<number>();
  useIsomorphicLayoutEffect(() => {
    if (relativeTo === undefined && hasRelativeDates) setNow(Date.now());
  }, [columns, rows, relativeTo, hasRelativeDates]);
  const relativeTime = relativeTo ?? now;
  const refreshDelay =
    relativeTo === undefined && hasRelativeDates && relativeTime !== undefined
      ? relativeRefreshDelay(columns, rows, relativeTime)
      : undefined;
  useEffect(() => {
    if (refreshDelay === undefined) return;
    const timeout = window.setTimeout(() => setNow(Date.now()), refreshDelay);
    return () => window.clearTimeout(timeout);
  }, [refreshDelay, relativeTime]);
  const sortColumn = columns.find((column) => column.key === activeSort?.key);
  const sortableColumns = columns.filter((column) => column.sortable !== false);
  const sortLabel =
    sortColumn && activeSort
      ? `${sortColumn.label} ${activeSort.direction === "asc" ? "ascending" : "descending"}`
      : undefined;
  const collator = collatorFor(locale);
  const indexedRows = rows.map((row, index) => ({ row, index }));
  const sortedRows =
    activeSort && sortColumn
      ? indexedRows.sort((a, b) => {
          const result = compareValues(a.row[sortColumn.key], b.row[sortColumn.key], sortColumn, collator);
          if (result === 0) return a.index - b.index;
          if (isEmpty(a.row[sortColumn.key]) || isEmpty(b.row[sortColumn.key])) {
            return result;
          }
          return activeSort.direction === "asc" ? result : -result;
        })
      : indexedRows;
  const primaryColumn = columns.find((column) => column.priority === "primary") ?? columns[0];
  const updateSort = (next: IDataTableSort | null, label?: string) => {
    if (sort === undefined) setInternalSort(next);
    setAnnouncement(
      next ? `Sorted by ${label}, ${next.direction === "asc" ? "ascending" : "descending"}` : "Sorting cleared",
    );
    onSortChange?.(next);
  };
  const changeSort = (column: IDataTableColumn) => {
    const next =
      activeSort?.key !== column.key
        ? { key: column.key, direction: "asc" as const }
        : activeSort.direction === "asc"
          ? { key: column.key, direction: "desc" as const }
          : null;
    updateSort(next, column.label);
  };
  return (
    <div
      data-testid="DataTable"
      data-slot="data-table"
      data-scroll="none"
      className={cn(paper, "@container w-full overflow-clip rounded-md text-sm")}
      {...props}
    >
      <Table className="hidden w-full border-collapse @md:table">
        {caption ? <TableCaption className="sr-only">{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            {columns.map((column) => {
              const direction = activeSort?.key === column.key ? activeSort.direction : undefined;
              const sortable = column.sortable !== false;
              return (
                <TableHead
                  key={column.key}
                  scope="col"
                  {...(direction
                    ? {
                        "aria-sort": direction === "asc" ? "ascending" : "descending",
                      }
                    : {})}
                  style={column.width ? { width: column.width } : undefined}
                  textAlign={column.align ?? (isNumeric(column.format) ? "end" : "start")}
                >
                  {sortable ? (
                    <TableSortButton
                      direction={direction}
                      onClick={() => changeSort(column)}
                      aria-label={`Sort by ${column.label}`}
                    >
                      {column.label}
                    </TableSortButton>
                  ) : (
                    column.label
                  )}
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedRows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={Math.max(columns.length, 1)} className="text-center text-sm text-muted-foreground">
                <span role="status">{emptyMessage}</span>
              </TableCell>
            </TableRow>
          ) : (
            sortedRows.map(({ row, index }) => (
              <TableRow key={rowIdentifier(row, rowKey, index)}>
                {columns.map((column) => (
                  <TableCell key={column.key} textAlign={column.align ?? (isNumeric(column.format) ? "end" : "start")}>
                    <DataTableValueCell column={column} row={row} locale={locale} relativeTo={relativeTime} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      {sortableColumns.length > 0 && (
        <div className="flex border-b border-border px-panel-sm py-control-y @md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" size="sm" truncate />}
              aria-label={sortLabel ? `Sort rows: ${sortLabel}` : "Sort rows"}
            >
              <ArrowDownUpIcon data-icon="inline-start" aria-hidden="true" />
              {sortLabel ?? "Sort rows"}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" aria-label="Sort rows">
              {sortableColumns.map((column) => {
                const direction = activeSort?.key === column.key ? activeSort.direction : undefined;
                const nextDirection = direction === "asc" ? "desc" : "asc";
                const Icon = nextDirection === "asc" ? ArrowUpIcon : ArrowDownIcon;
                return (
                  <DropdownMenuItem
                    key={column.key}
                    aria-description={nextDirection === "asc" ? "Sort ascending" : "Sort descending"}
                    onClick={() => updateSort({ key: column.key, direction: nextDirection }, column.label)}
                  >
                    <Icon aria-hidden="true" />
                    {column.label}
                  </DropdownMenuItem>
                );
              })}
              {sortColumn && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => updateSort(null)}>
                    <Undo2Icon aria-hidden="true" />
                    Clear sorting
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
      <ul aria-label="Rows" className="space-y-control-gap p-panel-sm @md:hidden">
        {sortedRows.length === 0 ? (
          <li className="p-control-y text-center text-sm text-muted-foreground">
            <span role="status">{emptyMessage}</span>
          </li>
        ) : (
          sortedRows.map(({ row, index }) => (
            <li
              key={rowIdentifier(row, rowKey, index)}
              className="rounded-sm border border-border px-control-x py-control-y"
            >
              {primaryColumn ? (
                <div className="text-sm font-medium">
                  <DataTableValueCell column={primaryColumn} row={row} locale={locale} relativeTo={relativeTime} />
                </div>
              ) : null}
              {columns.length > 1 ? (
                <dl className="mt-control-gap grid grid-cols-1 items-start gap-x-panel gap-y-control-gap text-sm @xs:grid-cols-2">
                  {columns
                    .filter((column) => column.key !== primaryColumn?.key)
                    .map((column) => (
                      // A value that does not fit beside its label moves below it, and one left alone on the last row
                      // takes the whole row, so its value ends at the card's edge.
                      <div
                        key={column.key}
                        className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-2 @xs:last:odd:col-span-full"
                      >
                        <dt className="max-w-full wrap-break-word text-muted-foreground">{column.label}</dt>
                        <dd className="ms-auto max-w-full text-end wrap-break-word tabular-nums">
                          <DataTableValueCell column={column} row={row} locale={locale} relativeTo={relativeTime} />
                        </dd>
                      </div>
                    ))}
                </dl>
              ) : null}
            </li>
          ))
        )}
      </ul>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
