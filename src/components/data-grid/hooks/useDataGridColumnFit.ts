import type { RowData, Table } from "@tanstack/react-table";
import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import type { DataGridFeatures } from "../DataGrid.js";
import type { IDataGridColumnFit } from "../DataGridColumnFitContext.js";
import { getDataGridColumnFit } from "../getDataGridColumnFit.js";

/** Measures the rendered table and derives temporary visibility without changing the table's saved choices. */
export function useDataGridColumnFit<T extends RowData>(
  table: Table<DataGridFeatures, T>,
  scope: RefObject<HTMLElement | null>,
  isEnabled: boolean,
  onWidthChange?: (width: number) => void,
): IDataGridColumnFit | undefined {
  const [fit, setFit] = useState<IDataGridColumnFit>();
  // The React adapter wraps the same atoms in a new table object on every render; the observer follows the atoms and
  // the column definitions, so rendering rows never disconnects and remeasures it.
  const atoms = table.atoms;
  const columns = table.options.columns;
  const latestOnWidthChange = useRef(onWidthChange);
  useLayoutEffect(() => {
    latestOnWidthChange.current = onWidthChange;
  });
  useLayoutEffect(() => {
    const element = scope.current;
    if (!isEnabled || !element) return;
    const container = element.querySelector<HTMLElement>('[data-slot="table-container"]');
    if (!container) return;
    let width = 0;
    const update = (): void => {
      if (width <= 0) return;
      latestOnWidthChange.current?.(width);
      const hiddenColumnIds = getDataGridColumnFit(table, width);
      setFit((previous) => {
        const unchanged = previous && previous.hiddenColumnIds.join("\0") === hiddenColumnIds.join("\0");
        if (unchanged && previous.width === width) return previous;
        return { width, hiddenColumnIds: unchanged ? previous.hiddenColumnIds : hiddenColumnIds };
      });
    };
    // Reading the width forces layout, so it is read when the container resizes rather than on every column change.
    const measure = (): void => {
      const measured = container.clientWidth;
      if (measured === width) return;
      width = measured;
      update();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    const subscriptions = [
      atoms.columnSizing.subscribe(update),
      atoms.columnVisibility.subscribe(update),
      atoms.columnOrder.subscribe(update),
    ];
    return () => {
      observer.disconnect();
      for (const subscription of subscriptions) subscription.unsubscribe();
    };
    // `table` changes identity on every render; its atoms and column definitions are what the effect reads.
  }, [atoms, columns, scope, isEnabled]);
  return isEnabled ? fit : undefined;
}
