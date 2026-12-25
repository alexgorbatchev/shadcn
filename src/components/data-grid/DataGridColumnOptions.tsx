import { Subscribe, type RowData } from "@tanstack/react-table";
import { ArrowDownIcon, ArrowUpIcon, Columns3Icon, Undo2Icon } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "../Badge.js";
import { Button } from "../Button.js";
import { Checkbox } from "../Checkbox.js";
import { Label } from "../Label.js";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../Popover.js";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "../Sheet.js";
import { getDataGridColumnLabel, type IDataGridControlProps } from "./DataGrid.js";
import { moveDataGridColumn } from "./moveDataGridColumn.js";

interface IDataGridColumnOptionsProps<T extends RowData> extends IDataGridControlProps<T> {
  /** Names of enabled columns temporarily hidden by the fitted grid. */
  hiddenLabels?: readonly string[];
  /**
   * Opens the options in a popover beside the trigger (the default) or in a side sheet, whose list scrolls on its own,
   * for tables with more columns than a popover holds.
   */
  presentation?: "popover" | "sheet";
}

const SURFACES = {
  popover: {
    Root: Popover,
    Trigger: PopoverTrigger,
    Header: PopoverHeader,
    Title: PopoverTitle,
    Description: PopoverDescription,
  },
  sheet: { Root: Sheet, Trigger: SheetTrigger, Header: SheetHeader, Title: SheetTitle, Description: SheetDescription },
} as const;

/**
 * Shows, hides, and reorders the columns that allow hiding. Columns with `enableHiding: false` keep their positions.
 * Reset restores the table's initial visibility, order, and sizes. `label` titles the trigger and surface.
 */
export function DataGridColumnOptions<T extends RowData>({
  table,
  label = "Columns",
  hiddenLabels = [],
  presentation = "popover",
}: IDataGridColumnOptionsProps<T>): ReactElement {
  const hiddenCount = hiddenLabels.length;
  const isSheet = presentation === "sheet";
  const { Root, Trigger, Header, Title, Description } = SURFACES[presentation];
  const body = (
    <>
      <Header>
        <Title>{label}</Title>
        {hiddenCount > 0 && (
          <Description>
            Hidden to fit: {hiddenLabels.join(", ")}. Widen the table or move a column earlier in this list.
          </Description>
        )}
      </Header>
      <Subscribe source={table.atoms.columnOrder}>
        {() => (
          <Subscribe source={table.atoms.columnVisibility}>
            {() => {
              const columns = table.getAllLeafColumns().filter((column) => column.getCanHide());
              const movableIds = columns.map((column) => column.id);
              const move = (columnId: string, offset: -1 | 1): void =>
                table.setColumnOrder(
                  moveDataGridColumn(
                    table.getAllLeafColumns().map((column) => column.id),
                    movableIds,
                    columnId,
                    offset,
                  ),
                );
              return (
                <ul
                  aria-label={label}
                  className={
                    isSheet
                      ? "grid min-h-0 content-start gap-1 overflow-y-auto overscroll-contain px-panel"
                      : "grid gap-1"
                  }
                >
                  {columns.map((column, index) => {
                    const name = getDataGridColumnLabel(column);
                    return (
                      <li key={column.id} className="flex items-center gap-1">
                        <Label className="min-w-0 flex-1 py-1">
                          <Checkbox
                            checked={column.getIsVisible()}
                            onCheckedChange={(checked) => column.toggleVisibility(checked)}
                          />
                          <span className="truncate">{name}</span>
                        </Label>
                        <Button
                          variant="outline"
                          size="icon-sm"
                          hitArea="large"
                          aria-label={`Move ${name} earlier`}
                          disabled={index === 0}
                          onClick={() => move(column.id, -1)}
                        >
                          <ArrowUpIcon aria-hidden="true" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon-sm"
                          hitArea="large"
                          aria-label={`Move ${name} later`}
                          disabled={index === columns.length - 1}
                          onClick={() => move(column.id, 1)}
                        >
                          <ArrowDownIcon aria-hidden="true" />
                        </Button>
                      </li>
                    );
                  })}
                </ul>
              );
            }}
          </Subscribe>
        )}
      </Subscribe>
      <Button
        variant="outline"
        size="sm"
        className={isSheet ? "m-panel mt-0 self-start" : undefined}
        onClick={() => {
          table.resetColumnVisibility();
          table.resetColumnOrder();
          table.resetColumnSizing();
        }}
      >
        <Undo2Icon aria-hidden="true" data-icon="inline-start" />
        Reset columns
      </Button>
    </>
  );
  return (
    <Root>
      <Trigger
        render={<Button variant="outline" />}
        aria-description={hiddenCount ? `${hiddenCount} hidden to fit` : undefined}
        title={hiddenCount ? `${hiddenCount} ${hiddenCount === 1 ? "column" : "columns"} hidden to fit` : undefined}
      >
        <Columns3Icon data-icon="inline-start" aria-hidden="true" />
        {label}
        {hiddenCount > 0 && (
          <Badge aria-hidden="true" variant="secondary" className="tabular-nums">
            {hiddenCount} hidden
          </Badge>
        )}
      </Trigger>
      {isSheet ? (
        <SheetContent width="22rem" className="gap-0">
          {body}
        </SheetContent>
      ) : (
        <PopoverContent align="end" className="max-w-(--available-width)">
          {body}
        </PopoverContent>
      )}
    </Root>
  );
}
