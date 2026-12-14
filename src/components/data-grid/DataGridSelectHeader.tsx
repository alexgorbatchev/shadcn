import { Subscribe, type RowData } from "@tanstack/react-table";
import type { ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
import { Checkbox } from "../Checkbox.js";
import type { IDataGridControlProps } from "./DataGrid.js";

type DataGridSelectHeaderProps<T extends RowData> = IDataGridControlProps<T> & IDensityProps;

/** Selects the selectable filtered rows across every page, preserving selections hidden by filters. */
export function DataGridSelectHeader<T extends RowData>({
  table,
  label = "Select all filtered rows",
  density,
}: DataGridSelectHeaderProps<T>): ReactElement {
  return (
    <Subscribe
      source={table.store}
      selector={(state) => ({
        selection: state.rowSelection,
        filters: state.columnFilters,
        filter: state.globalFilter,
      })}
    >
      {() => {
        // One pass over every filtered row; top-level rows have no parents to ask about sub-row selection.
        let total = 0;
        let selected = 0;
        for (const row of table.getFilteredRowModel().flatRows) {
          if (!row.getCanSelect()) continue;
          if (row.depth > 0 && !row.getParentRows().every((parent) => parent.getCanSelectSubRows())) continue;
          total += 1;
          if (row.getIsSelected()) selected += 1;
        }
        return (
          <Checkbox
            aria-label={label}
            density={density}
            disabled={total === 0}
            checked={total > 0 && selected === total}
            indeterminate={selected > 0 && selected < total}
            onCheckedChange={(checked) => table.toggleAllRowsSelected(checked)}
          />
        );
      }}
    </Subscribe>
  );
}

export type { DataGridSelectHeaderProps };
