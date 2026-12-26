import type { BaseUIEvent } from "@base-ui/react/types";
import { Subscribe, type RowData } from "@tanstack/react-table";
import { ListFilterIcon, XIcon } from "lucide-react";
import { useId, useMemo, type KeyboardEvent, type ReactElement } from "react";
import type { ILabelValue } from "../../options/types.js";
import { useComboboxAnchor } from "../../hooks/useComboboxAnchor.js";
import { Badge } from "../Badge.js";
import { Button } from "../Button.js";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "../Combobox.js";
import { NumberField, NumberFieldGroup, NumberFieldInput } from "../NumberField.js";
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "../Popover.js";
import { ScrollArea } from "../ScrollArea.js";
import type {
  DataGridColumn,
  IDataGridFilterControlProps,
  IDataGridOptionsFilter,
  IDataGridRangeFilter,
} from "./DataGrid.js";
import { getDataGridFilterLabel } from "./getDataGridFilterLabel.js";
import { getDataGridFilterOptions } from "./getDataGridFilterOptions.js";
import { readDataGridOptionValues } from "./readDataGridOptionValues.js";
import { readDataGridRange, type DataGridRange } from "./readDataGridRange.js";

interface IDataGridRangeFilterControlProps<T extends RowData> {
  column: DataGridColumn<T>;
  filter: IDataGridRangeFilter;
  label: string;
  disabledReason?: string;
}

/** Names a bound inside its field, where it stays once a number is entered. The input's own label says the same. */
function DataGridRangeBound({ children }: { children: string }): ReactElement {
  return (
    <span aria-hidden="true" className="flex shrink-0 items-center ps-control-x text-sm text-muted-foreground">
      {children}
    </span>
  );
}

function DataGridRangeFilterControl<T extends RowData>({
  column,
  filter,
  label,
  disabledReason,
}: IDataGridRangeFilterControlProps<T>): ReactElement {
  const labelId = useId();
  const reasonId = useId();
  const availableId = useId();
  const [min, max] = readDataGridRange(column.getFilterValue());
  const available = column.getFacetedMinMaxValues();
  const formatter = useMemo(() => new Intl.NumberFormat(undefined, filter.format), [filter.format]);
  const availableLabel = available?.map((bound) => formatter.format(bound));
  const isDisabled = disabledReason !== undefined;
  const describedBy = [available && availableId, isDisabled && reasonId].filter(Boolean).join(" ") || undefined;
  const update = (next: DataGridRange): void =>
    column.setFilterValue(next[0] === null && next[1] === null ? undefined : next);
  return (
    <div role="group" aria-labelledby={labelId} className="grid gap-1.5 [@media(max-height:600px)]:gap-1">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 text-xs">
        <span id={labelId} className="font-medium text-foreground">
          {label}
        </span>
        {availableLabel && (
          <span id={availableId} className="text-muted-foreground">
            Available: {[...new Set(availableLabel)].join("–")}
          </span>
        )}
      </div>
      {filter.presets && (
        <div className="flex flex-wrap gap-1">
          {filter.presets.map((preset) => {
            const isActive = min === preset.bounds[0] && max === preset.bounds[1];
            return (
              <Button
                key={preset.label}
                type="button"
                size="sm"
                variant={isActive ? "secondary" : "outline"}
                disabled={isDisabled}
                aria-pressed={isActive}
                aria-describedby={describedBy}
                onClick={() => update(preset.bounds)}
              >
                {preset.label}
              </Button>
            );
          })}
        </div>
      )}
      <div className="grid grid-cols-2 gap-2">
        <NumberField
          value={min}
          disabled={isDisabled}
          step={filter.step}
          format={filter.format}
          onValueChange={(value) => update([value, max])}
        >
          <NumberFieldGroup>
            <DataGridRangeBound>Min</DataGridRangeBound>
            <NumberFieldInput aria-label={`Minimum ${label}`} aria-describedby={describedBy} />
          </NumberFieldGroup>
        </NumberField>
        <NumberField
          value={max}
          disabled={isDisabled}
          step={filter.step}
          format={filter.format}
          onValueChange={(value) => update([min, value])}
        >
          <NumberFieldGroup>
            <DataGridRangeBound>Max</DataGridRangeBound>
            <NumberFieldInput aria-label={`Maximum ${label}`} aria-describedby={describedBy} />
          </NumberFieldGroup>
        </NumberField>
      </div>
      {isDisabled && (
        <p id={reasonId} className="text-xs text-muted-foreground">
          {disabledReason}
        </p>
      )}
    </div>
  );
}

interface IDataGridOptionsFilterControlProps<T extends RowData> {
  column: DataGridColumn<T>;
  filter: IDataGridOptionsFilter;
  options: readonly ILabelValue[];
  label: string;
  disabledReason?: string;
}

function DataGridOptionsFilterControl<T extends RowData>({
  column,
  filter,
  options,
  label,
  disabledReason,
}: IDataGridOptionsFilterControlProps<T>): ReactElement {
  const labelId = useId();
  const reasonId = useId();
  const isDisabled = disabledReason !== undefined;
  const describedBy = isDisabled ? reasonId : undefined;
  const anchor = useComboboxAnchor();
  const counts = column.getFacetedUniqueValues();
  // A saved value whose option no longer exists stays visible, so it can still be removed.
  const selected = readDataGridOptionValues(column.getFilterValue()).map(
    (value) => options.find((option) => option.value === value) ?? { label: value, value },
  );
  const update = (next: readonly ILabelValue[]): void =>
    column.setFilterValue(next.length ? next.map((option) => option.value) : undefined);
  const handleEscape = (event: BaseUIEvent<KeyboardEvent<HTMLElement>>): void => {
    // Let Escape reach the enclosing filter panel when the options are already closed.
    if (event.key === "Escape" && event.currentTarget.getAttribute("aria-expanded") === "false") {
      event.preventBaseUIHandler();
    }
  };
  const content = (
    <>
      <ComboboxEmpty>No matches.</ComboboxEmpty>
      <ComboboxList>
        {(option: ILabelValue) => (
          <ComboboxItem key={option.value} value={option}>
            <span className="min-w-0 flex-1 truncate">{option.label}</span>{" "}
            <span className="text-xs text-muted-foreground tabular-nums">{counts.get(option.value) ?? 0}</span>
          </ComboboxItem>
        )}
      </ComboboxList>
    </>
  );
  return (
    <div className="grid gap-1.5 [@media(max-height:600px)]:gap-1">
      <span id={labelId} className="text-xs font-medium text-muted-foreground">
        {label}
      </span>
      {filter.multiple === false ? (
        <Combobox
          items={options}
          disabled={isDisabled}
          value={selected[0] ?? null}
          onValueChange={(option: ILabelValue | null) => update(option ? [option] : [])}
          itemToStringLabel={(option: ILabelValue) => option.label}
          isItemEqualToValue={(option: ILabelValue, value: ILabelValue) => option.value === value.value}
        >
          <ComboboxInput
            aria-labelledby={labelId}
            aria-describedby={describedBy}
            placeholder="Any"
            showClear
            clearLabel={`Clear ${label}`}
            onKeyDown={handleEscape}
          />
          <ComboboxContent>{content}</ComboboxContent>
        </Combobox>
      ) : (
        <Combobox
          items={options}
          disabled={isDisabled}
          multiple
          value={selected}
          onValueChange={(chosen: ILabelValue[]) => update(chosen)}
          itemToStringLabel={(option: ILabelValue) => option.label}
          isItemEqualToValue={(option: ILabelValue, value: ILabelValue) => option.value === value.value}
        >
          <ComboboxChips ref={anchor}>
            <ComboboxValue>
              {(chosen: ILabelValue[]) => (
                <>
                  {chosen.map((option) => (
                    <ComboboxChip key={option.value} removeLabel={`Remove ${option.label}`}>
                      {option.label}
                    </ComboboxChip>
                  ))}
                  <ComboboxChipsInput
                    aria-labelledby={labelId}
                    aria-describedby={describedBy}
                    placeholder={chosen.length ? undefined : "Any"}
                    onKeyDown={handleEscape}
                  />
                  {/* Opens every choice without typing, for long lists such as a library's genres. */}
                  <ComboboxTrigger
                    aria-label={`Show ${label} choices`}
                    aria-describedby={describedBy}
                    className="ms-auto shrink-0 rounded-sm outline-none focus-visible:ring-(length:--focus-line) focus-visible:ring-focus"
                    onKeyDown={handleEscape}
                  />
                </>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <ComboboxContent anchor={anchor}>{content}</ComboboxContent>
        </Combobox>
      )}
      {isDisabled && (
        <p id={reasonId} className="text-xs text-muted-foreground">
          {disabledReason}
        </p>
      )}
    </div>
  );
}

/**
 * Edits the filters of every column whose `meta.filter` describes one, hidden columns included. Filters combine with
 * each other and with the global filter; each control suggests only values the other filters leave. The trigger counts
 * the active column filters, and Clear filters removes them all. `label` titles the trigger and popover; `options`
 * supplies options-filter choices that depend on runtime data, and `disabledReasons` disables the filters it names
 * with the reason beside each.
 */
export function DataGridFilters<T extends RowData>({
  table,
  label = "Filters",
  options,
  disabledReasons,
  onOpenChange,
}: IDataGridFilterControlProps<T>): ReactElement {
  return (
    <Popover onOpenChange={onOpenChange}>
      <Subscribe source={table.atoms.columnFilters}>
        {(filters) => (
          <PopoverTrigger render={<Button variant="outline" />}>
            <ListFilterIcon data-icon="inline-start" aria-hidden="true" />
            {label}
            {filters.length > 0 && (
              <Badge variant="secondary">
                {filters.length}
                <span className="sr-only"> active</span>
              </Badge>
            )}
          </PopoverTrigger>
        )}
      </Subscribe>
      <PopoverContent
        align="end"
        className="max-h-(--available-height) w-80 max-w-(--available-width) [@media(max-height:600px)]:gap-2 [@media(max-height:600px)]:py-2"
      >
        <PopoverHeader>
          <PopoverTitle>{label}</PopoverTitle>
        </PopoverHeader>
        <Subscribe source={table.atoms.columnFilters}>
          {(filters) => (
            <>
              {/* Leave room for the scrollbar and the focused field's outer ring. */}
              <ScrollArea className="-my-1 -ms-1 -me-2.5 flex-1 border-y border-transparent data-overflow-y-start:border-t-border data-overflow-y-end:border-b-border [&>[data-slot=scroll-area-viewport]]:scroll-py-3">
                <div className="grid gap-3 py-1 ps-1 pe-2.5 group-data-has-overflow-y/scroll-area:pe-4 [@media(max-height:600px)]:gap-1.5">
                  {table.getAllLeafColumns().map((column) => {
                    const filter = column.columnDef.meta?.filter;
                    if (!filter) return null;
                    const name = getDataGridFilterLabel(column);
                    return filter.variant === "range" ? (
                      <DataGridRangeFilterControl
                        key={column.id}
                        column={column}
                        filter={filter}
                        label={name}
                        disabledReason={disabledReasons?.[column.id]}
                      />
                    ) : (
                      <DataGridOptionsFilterControl
                        key={column.id}
                        column={column}
                        filter={filter}
                        options={getDataGridFilterOptions(column, options)}
                        label={name}
                        disabledReason={disabledReasons?.[column.id]}
                      />
                    );
                  })}
                </div>
              </ScrollArea>
              <Button
                variant="outline"
                size="sm"
                disabled={filters.length === 0}
                onClick={() => table.setColumnFilters([])}
              >
                <XIcon aria-hidden="true" data-icon="inline-start" />
                Clear filters
              </Button>
            </>
          )}
        </Subscribe>
      </PopoverContent>
    </Popover>
  );
}
