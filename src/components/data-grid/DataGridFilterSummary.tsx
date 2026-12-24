import { Subscribe, type RowData } from "@tanstack/react-table";
import { XIcon } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "../Badge.js";
import { Button } from "../Button.js";
import type { IDataGridFilterControlProps } from "./DataGrid.js";
import { describeDataGridFilter } from "./describeDataGridFilter.js";
import { getDataGridFilterLabel } from "./getDataGridFilterLabel.js";
import { getDataGridFilterOptions } from "./getDataGridFilterOptions.js";

/**
 * Lists the active filters of columns whose `meta.filter` describes one, each with a button that removes it, followed by
 * Clear filters. Renders nothing while no such filter is active. `label` names the list; `options` supplies the
 * options-filter choices given to `DataGridFilters`, so the summary names them the same way.
 */
export function DataGridFilterSummary<T extends RowData>({
  table,
  label = "Active filters",
  options,
}: IDataGridFilterControlProps<T>): ReactElement {
  return (
    <Subscribe source={table.atoms.columnFilters}>
      {() => {
        const active = table.getAllLeafColumns().flatMap((column) => {
          const filter = column.columnDef.meta?.filter;
          const description = filter
            ? describeDataGridFilter(filter, column.getFilterValue(), getDataGridFilterOptions(column, options))
            : "";
          return description ? [{ column, description, name: getDataGridFilterLabel(column) }] : [];
        });
        return (
          <>
            {active.length > 0 && (
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                {/* At touch density the rows sit one touch target apart, so no remove button takes taps from the row above. */}
                <ul
                  aria-label={label}
                  className="flex min-w-0 flex-wrap gap-x-1.5 gap-y-[max(0.375rem,calc(var(--ag-target-min)-var(--ag-tag-h)))]"
                >
                  {active.map(({ column, description, name }) => (
                    <li key={column.id} className="min-w-0">
                      <Badge variant="outline" className="max-w-full overflow-visible pe-0">
                        <span className="truncate">
                          {name}: {description}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          className="-me-px size-tag"
                          aria-label={`Remove ${name} filter`}
                          onClick={() => column.setFilterValue(undefined)}
                        >
                          <XIcon aria-hidden="true" />
                        </Button>
                      </Badge>
                    </li>
                  ))}
                </ul>
                <Button variant="ghost" size="xs" onClick={() => table.setColumnFilters([])}>
                  <XIcon aria-hidden="true" data-icon="inline-start" />
                  Clear filters
                </Button>
              </div>
            )}
          </>
        );
      }}
    </Subscribe>
  );
}
