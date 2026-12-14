import type { RowData, Table } from "@tanstack/react-table";
import { useLayoutEffect, type RefObject } from "react";
import type { DataGridFeatures } from "../DataGrid.js";
import { getDataGridColumnSizeVariables } from "../getDataGridColumnSizeVariables.js";

/**
 * Writes every column's size to its CSS variable on `scope` whenever column sizing, visibility or order changes, so
 * resizing updates widths without rendering the grid again.
 */
export function useDataGridColumnSizes<T extends RowData>(
  table: Table<DataGridFeatures, T>,
  scope: RefObject<HTMLElement | null>,
): void {
  // The React adapter wraps the same atoms in a new table object on every render, so the subscription follows the
  // atoms and the column definitions, which decide which variable each column uses.
  const atoms = table.atoms;
  const columns = table.options.columns;
  useLayoutEffect(() => {
    const written = new Map<string, string>();
    const write = (): void => {
      const element = scope.current;
      if (!element) return;
      for (const [id, variable] of getDataGridColumnSizeVariables(table)) {
        const column = table.getColumn(id);
        if (!column) continue;
        const value = `${column.getSize()}px`;
        // Writing an unchanged custom property still invalidates the styles of every row.
        if (written.get(variable) === value) continue;
        written.set(variable, value);
        element.style.setProperty(variable, value);
      }
    };
    write();
    const subscriptions = [
      atoms.columnSizing.subscribe(write),
      atoms.columnVisibility.subscribe(write),
      atoms.columnOrder.subscribe(write),
    ];
    return () => {
      for (const subscription of subscriptions) subscription.unsubscribe();
    };
    // `table` changes identity on every render; its atoms and column definitions are what the effect reads.
  }, [atoms, columns, scope]);
}
