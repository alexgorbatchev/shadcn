import { ListChecksIcon, ListFilterIcon, ReplaceIcon, XIcon } from "lucide-react";
import { createColumnHelper, useTable } from "@tanstack/react-table";
import { memo, useState } from "react";
import { Button } from "../../../Button";
import {
  DataGridSelectHeader,
  DataGridSelectCell,
  dataGridFeatures,
  type IDataGridControlProps,
  type DataGridSelectCellProps,
} from "../../../data-grid";

interface ISelectionRow {
  id: string;
  name: string;
  children?: ISelectionRow[];
}

const data: ISelectionRow[] = [
  {
    id: "parent",
    name: "Parent",
    children: [
      { id: "child", name: "Child" },
      { id: "sibling", name: "Sibling" },
    ],
  },
  { id: "disabled", name: "Disabled" },
];
const helper = createColumnHelper<typeof dataGridFeatures, ISelectionRow>();
const columns = helper.columns([helper.accessor("name", { filterFn: "includesString" })]);
const replacement: ISelectionRow[] = [{ id: "replacement", name: "Replacement" }];
const SelectionHeader = memo(function SelectionHeader({ table }: IDataGridControlProps<ISelectionRow>) {
  return <DataGridSelectHeader table={table} />;
});
const SelectionCell = memo(function SelectionCell(props: DataGridSelectCellProps<ISelectionRow>) {
  return <DataGridSelectCell {...props} />;
});

/** The owner deliberately omits selection/filter subscriptions; each public control must observe its own state. */
export function SelectionControls({
  selectChildren = true,
  focusable = true,
}: {
  selectChildren?: boolean;
  focusable?: boolean;
}) {
  const [isReplacement, setReplacement] = useState(false);
  const [isEnabled, setEnabled] = useState(true);
  const table = useTable(
    {
      features: dataGridFeatures,
      columns,
      data: isReplacement ? replacement : data,
      getRowId: (row) => row.id,
      getSubRows: (row) => row.children,
      enableRowSelection: (row) => isEnabled && row.id !== "disabled",
      enableSubRowSelection: selectChildren,
    },
    () => null,
  );
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex w-full flex-wrap gap-x-4 gap-y-3 text-sm">
        <div className="flex w-full items-center gap-2 font-medium">
          <SelectionHeader table={table} />
          Select all filtered rows
        </div>
        {table.getCoreRowModel().flatRows.map((row) => (
          <div key={row.id} className="flex items-center gap-2">
            <SelectionCell table={table} row={row} label={`Select ${row.original.name}`} focusable={focusable} />
            {row.original.name}
          </div>
        ))}
      </div>
      <Button onClick={() => table.getColumn("name")?.setFilterValue("Disabled")}>
        <ListFilterIcon aria-hidden="true" data-icon="inline-start" />
        Show disabled rows
      </Button>
      <Button onClick={() => table.setColumnFilters([])}>
        <XIcon aria-hidden="true" data-icon="inline-start" />
        Clear filter
      </Button>
      <Button onClick={() => setReplacement(true)}>
        <ReplaceIcon aria-hidden="true" data-icon="inline-start" />
        Replace rows
      </Button>
      <Button onClick={() => setEnabled((enabled) => !enabled)}>
        <ListChecksIcon aria-hidden="true" data-icon="inline-start" />
        {isEnabled ? "Disable selection" : "Enable selection"}
      </Button>
    </div>
  );
}
