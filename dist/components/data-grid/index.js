import {
  getDataGridColumnFitMaximum,
  dataGridFeatures2,
  getDataGridColumnLabel,
  DataGridCells2,
  DataGrid2,
  DataGridColumnHeader2,
  DataGridFilter2,
  DataGridPagination2
} from "../../chunk-4cctpf0s.js";
import"../../chunk-r4m2rwnx.js";
import"../../chunk-sngtcwn2.js";
import"../../chunk-0crpymmr.js";
import"../../chunk-311evavt.js";
import"../../chunk-rjjwytbx.js";
import"../../chunk-y27kesza.js";
import"../../chunk-jpvw9xqy.js";
import {
  Button2
} from "../../chunk-9b8pb1x0.js";
import"../../chunk-zdwjecn5.js";
import"../../chunk-0bxyt5pz.js";
import"../../chunk-a90g1v5c.js";
import"../../chunk-t8c4e6ah.js";
import"../../chunk-gthhk560.js";
import"../../chunk-psyx0tcy.js";
import {
  Badge2
} from "../../chunk-y9ggfthm.js";
import {
  Checkbox2
} from "../../chunk-rd3zekxw.js";
import {
  Label2
} from "../../chunk-ah9xxbrf.js";
import {
  Popover2,
  PopoverTrigger2,
  PopoverContent2,
  PopoverHeader2,
  PopoverTitle2,
  PopoverDescription2
} from "../../chunk-jrgwwmb6.js";
import {
  Sheet2,
  SheetTrigger2,
  SheetContent2,
  SheetHeader2,
  SheetTitle2,
  SheetDescription2
} from "../../chunk-82hwz31e.js";
import {
  Combobox2,
  ComboboxValue2,
  ComboboxTrigger2,
  ComboboxInput2,
  ComboboxContent2,
  ComboboxList2,
  ComboboxItem2,
  ComboboxEmpty2,
  ComboboxChips2,
  ComboboxChip2,
  ComboboxChipsInput2,
  useComboboxAnchor2
} from "../../chunk-fa1gk4qr.js";
import"../../chunk-yesgb9c1.js";
import"../../chunk-8ntb708w.js";
import {
  NumberField2,
  NumberFieldGroup2,
  NumberFieldInput2
} from "../../chunk-qy1dp62k.js";
import {
  ScrollArea2
} from "../../chunk-7wk38yar.js";
import"../../chunk-7rgee5rs.js";
// src/components/data-grid/DataGridColumnOptions.tsx
import { Subscribe } from "@tanstack/react-table";
import { ArrowDownIcon, ArrowUpIcon, Columns3Icon, Undo2Icon } from "lucide-react";

// src/components/data-grid/moveDataGridColumn.ts
function moveDataGridColumn(order, movableIds, columnId, offset) {
  const index = movableIds.indexOf(columnId);
  const neighbour = index < 0 ? undefined : movableIds[index + offset];
  if (neighbour === undefined)
    return [...order];
  return order.map((id) => id === columnId ? neighbour : id === neighbour ? columnId : id);
}

// src/components/data-grid/DataGridColumnOptions.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var SURFACES = {
  popover: {
    Root: Popover2,
    Trigger: PopoverTrigger2,
    Header: PopoverHeader2,
    Title: PopoverTitle2,
    Description: PopoverDescription2
  },
  sheet: { Root: Sheet2, Trigger: SheetTrigger2, Header: SheetHeader2, Title: SheetTitle2, Description: SheetDescription2 }
};
function DataGridColumnOptions({
  table,
  label = "Columns",
  hiddenLabels = [],
  presentation = "popover"
}) {
  const hiddenCount = hiddenLabels.length;
  const isSheet = presentation === "sheet";
  const { Root, Trigger, Header, Title, Description } = SURFACES[presentation];
  const body = /* @__PURE__ */ jsxs(Fragment, {
    children: [
      /* @__PURE__ */ jsxs(Header, {
        children: [
          /* @__PURE__ */ jsx(Title, {
            children: label
          }),
          hiddenCount > 0 && /* @__PURE__ */ jsxs(Description, {
            children: [
              "Hidden to fit: ",
              hiddenLabels.join(", "),
              ". Widen the table or move a column earlier in this list."
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx(Subscribe, {
        source: table.atoms.columnOrder,
        children: () => /* @__PURE__ */ jsx(Subscribe, {
          source: table.atoms.columnVisibility,
          children: () => {
            const columns = table.getAllLeafColumns().filter((column) => column.getCanHide());
            const movableIds = columns.map((column) => column.id);
            const move = (columnId, offset) => table.setColumnOrder(moveDataGridColumn(table.getAllLeafColumns().map((column) => column.id), movableIds, columnId, offset));
            return /* @__PURE__ */ jsx("ul", {
              "aria-label": label,
              className: isSheet ? "grid min-h-0 content-start gap-1 overflow-y-auto overscroll-contain px-panel" : "grid gap-1",
              children: columns.map((column, index) => {
                const name = getDataGridColumnLabel(column);
                return /* @__PURE__ */ jsxs("li", {
                  className: "flex items-center gap-1",
                  children: [
                    /* @__PURE__ */ jsxs(Label2, {
                      className: "min-w-0 flex-1 py-1",
                      children: [
                        /* @__PURE__ */ jsx(Checkbox2, {
                          checked: column.getIsVisible(),
                          onCheckedChange: (checked) => column.toggleVisibility(checked)
                        }),
                        /* @__PURE__ */ jsx("span", {
                          className: "truncate",
                          children: name
                        })
                      ]
                    }),
                    /* @__PURE__ */ jsx(Button2, {
                      variant: "outline",
                      size: "icon-sm",
                      hitArea: "large",
                      "aria-label": `Move ${name} earlier`,
                      disabled: index === 0,
                      onClick: () => move(column.id, -1),
                      children: /* @__PURE__ */ jsx(ArrowUpIcon, {
                        "aria-hidden": "true"
                      })
                    }),
                    /* @__PURE__ */ jsx(Button2, {
                      variant: "outline",
                      size: "icon-sm",
                      hitArea: "large",
                      "aria-label": `Move ${name} later`,
                      disabled: index === columns.length - 1,
                      onClick: () => move(column.id, 1),
                      children: /* @__PURE__ */ jsx(ArrowDownIcon, {
                        "aria-hidden": "true"
                      })
                    })
                  ]
                }, column.id);
              })
            });
          }
        })
      }),
      /* @__PURE__ */ jsxs(Button2, {
        variant: "outline",
        size: "sm",
        className: isSheet ? "m-panel mt-0 self-start" : undefined,
        onClick: () => {
          table.resetColumnVisibility();
          table.resetColumnOrder();
          table.resetColumnSizing();
        },
        children: [
          /* @__PURE__ */ jsx(Undo2Icon, {
            "aria-hidden": "true",
            "data-icon": "inline-start"
          }),
          "Reset columns"
        ]
      })
    ]
  });
  return /* @__PURE__ */ jsxs(Root, {
    children: [
      /* @__PURE__ */ jsxs(Trigger, {
        render: /* @__PURE__ */ jsx(Button2, {
          variant: "outline"
        }),
        "aria-description": hiddenCount ? `${hiddenCount} hidden to fit` : undefined,
        title: hiddenCount ? `${hiddenCount} ${hiddenCount === 1 ? "column" : "columns"} hidden to fit` : undefined,
        children: [
          /* @__PURE__ */ jsx(Columns3Icon, {
            "data-icon": "inline-start",
            "aria-hidden": "true"
          }),
          label,
          hiddenCount > 0 && /* @__PURE__ */ jsxs(Badge2, {
            "aria-hidden": "true",
            variant: "secondary",
            className: "tabular-nums",
            children: [
              hiddenCount,
              " hidden"
            ]
          })
        ]
      }),
      isSheet ? /* @__PURE__ */ jsx(SheetContent2, {
        width: "22rem",
        className: "gap-0",
        children: body
      }) : /* @__PURE__ */ jsx(PopoverContent2, {
        align: "end",
        className: "max-w-(--available-width)",
        children: body
      })
    ]
  });
}
// src/components/data-grid/constrainDataGridColumnSizing.ts
import {
  functionalUpdate
} from "@tanstack/react-table";
function constrainDataGridColumnSizing(table, updater, width, preferred) {
  const previous = table.atoms.columnSizing.get();
  const next = functionalUpdate(updater, previous);
  return Object.fromEntries(Object.entries(next).map(([id, size]) => {
    const column = table.getColumn(id);
    if (size === previous[id])
      return [id, preferred[id]];
    const fitted = width <= 0 || !column?.getIsVisible() || column.columnDef.meta?.fill ? size : Math.max(column.columnDef.minSize ?? 20, Math.min(size, getDataGridColumnFitMaximum(table, id, width)));
    return [id, fitted === (column?.getSize() ?? previous[id]) ? preferred[id] : fitted];
  }).filter(([, size]) => size !== undefined));
}
// src/components/data-grid/fitDataGridColumnSizing.ts
function fitDataGridColumnSizing(table, preferred, width) {
  const next = { ...preferred };
  if (width > 0) {
    const required = table.getVisibleLeafColumns().filter((column) => !column.getCanHide() || column.columnDef.meta?.fill);
    const preferredSize = (column) => Math.min(column.columnDef.maxSize ?? Number.MAX_SAFE_INTEGER, Math.max(column.columnDef.minSize ?? 20, preferred[column.id] ?? column.columnDef.size ?? 150));
    let excess = required.reduce((sum, column) => sum + (column.columnDef.meta?.fill ? column.columnDef.minSize ?? 20 : preferredSize(column)), 0) - width;
    for (const column of required.toReversed()) {
      if (excess <= 0)
        break;
      if (column.columnDef.meta?.fill || !column.getCanResize())
        continue;
      const size = preferredSize(column);
      const shrink = Math.min(excess, size - (column.columnDef.minSize ?? 20));
      if (shrink > 0) {
        next[column.id] = size - shrink;
        excess -= shrink;
      }
    }
  }
  const current = table.atoms.columnSizing.get();
  const entries = Object.entries(next);
  return entries.length === Object.keys(current).length && entries.every(([id, size]) => current[id] === size) ? current : next;
}
// src/components/data-grid/DataGridFilters.tsx
import { Subscribe as Subscribe2 } from "@tanstack/react-table";
import { ListFilterIcon, XIcon } from "lucide-react";
import { useId, useMemo } from "react";

// src/components/data-grid/getDataGridFilterLabel.ts
function getDataGridFilterLabel(column) {
  return column.columnDef.meta?.filter?.label ?? getDataGridColumnLabel(column);
}

// src/components/data-grid/getDataGridFilterOptions.ts
var NO_OPTIONS = [];
function getDataGridFilterOptions(column, options) {
  const filter = column.columnDef.meta?.filter;
  return options?.[column.id] ?? (filter?.variant === "options" ? filter.options : undefined) ?? NO_OPTIONS;
}

// src/components/data-grid/readDataGridOptionValues.ts
var NO_VALUES = [];
function readDataGridOptionValues(value) {
  if (!Array.isArray(value))
    return NO_VALUES;
  return value.filter((item) => typeof item === "string");
}

// src/components/data-grid/readDataGridRange.ts
var OPEN_RANGE = [null, null];
function readBound(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}
function readDataGridRange(value) {
  if (!Array.isArray(value) || value.length !== 2)
    return OPEN_RANGE;
  return [readBound(value[0]), readBound(value[1])];
}

// src/components/data-grid/DataGridFilters.tsx
import { jsx as jsx2, jsxs as jsxs2, Fragment as Fragment2 } from "react/jsx-runtime";
function DataGridRangeBound({ children }) {
  return /* @__PURE__ */ jsx2("span", {
    "aria-hidden": "true",
    className: "flex shrink-0 items-center ps-control-x text-sm text-muted-foreground",
    children
  });
}
function DataGridRangeFilterControl({
  column,
  filter,
  label,
  disabledReason
}) {
  const labelId = useId();
  const reasonId = useId();
  const availableId = useId();
  const [min, max] = readDataGridRange(column.getFilterValue());
  const available = column.getFacetedMinMaxValues();
  const formatter = useMemo(() => new Intl.NumberFormat(undefined, filter.format), [filter.format]);
  const availableLabel = available?.map((bound) => formatter.format(bound));
  const isDisabled = disabledReason !== undefined;
  const describedBy = [available && availableId, isDisabled && reasonId].filter(Boolean).join(" ") || undefined;
  const update = (next) => column.setFilterValue(next[0] === null && next[1] === null ? undefined : next);
  return /* @__PURE__ */ jsxs2("div", {
    role: "group",
    "aria-labelledby": labelId,
    className: "grid gap-1.5 [@media(max-height:600px)]:gap-1",
    children: [
      /* @__PURE__ */ jsxs2("div", {
        className: "flex flex-wrap items-baseline justify-between gap-x-2 text-xs",
        children: [
          /* @__PURE__ */ jsx2("span", {
            id: labelId,
            className: "font-medium text-foreground",
            children: label
          }),
          availableLabel && /* @__PURE__ */ jsxs2("span", {
            id: availableId,
            className: "text-muted-foreground",
            children: [
              "Available: ",
              [...new Set(availableLabel)].join("–")
            ]
          })
        ]
      }),
      filter.presets && /* @__PURE__ */ jsx2("div", {
        className: "flex flex-wrap gap-1",
        children: filter.presets.map((preset) => {
          const isActive = min === preset.bounds[0] && max === preset.bounds[1];
          return /* @__PURE__ */ jsx2(Button2, {
            type: "button",
            size: "sm",
            variant: isActive ? "secondary" : "outline",
            disabled: isDisabled,
            "aria-pressed": isActive,
            "aria-describedby": describedBy,
            onClick: () => update(preset.bounds),
            children: preset.label
          }, preset.label);
        })
      }),
      /* @__PURE__ */ jsxs2("div", {
        className: "grid grid-cols-2 gap-2",
        children: [
          /* @__PURE__ */ jsx2(NumberField2, {
            value: min,
            disabled: isDisabled,
            step: filter.step,
            format: filter.format,
            onValueChange: (value) => update([value, max]),
            children: /* @__PURE__ */ jsxs2(NumberFieldGroup2, {
              children: [
                /* @__PURE__ */ jsx2(DataGridRangeBound, {
                  children: "Min"
                }),
                /* @__PURE__ */ jsx2(NumberFieldInput2, {
                  "aria-label": `Minimum ${label}`,
                  "aria-describedby": describedBy
                })
              ]
            })
          }),
          /* @__PURE__ */ jsx2(NumberField2, {
            value: max,
            disabled: isDisabled,
            step: filter.step,
            format: filter.format,
            onValueChange: (value) => update([min, value]),
            children: /* @__PURE__ */ jsxs2(NumberFieldGroup2, {
              children: [
                /* @__PURE__ */ jsx2(DataGridRangeBound, {
                  children: "Max"
                }),
                /* @__PURE__ */ jsx2(NumberFieldInput2, {
                  "aria-label": `Maximum ${label}`,
                  "aria-describedby": describedBy
                })
              ]
            })
          })
        ]
      }),
      isDisabled && /* @__PURE__ */ jsx2("p", {
        id: reasonId,
        className: "text-xs text-muted-foreground",
        children: disabledReason
      })
    ]
  });
}
function DataGridOptionsFilterControl({
  column,
  filter,
  options,
  label,
  disabledReason
}) {
  const labelId = useId();
  const reasonId = useId();
  const isDisabled = disabledReason !== undefined;
  const describedBy = isDisabled ? reasonId : undefined;
  const anchor = useComboboxAnchor2();
  const counts = column.getFacetedUniqueValues();
  const selected = readDataGridOptionValues(column.getFilterValue()).map((value) => options.find((option) => option.value === value) ?? { label: value, value });
  const update = (next) => column.setFilterValue(next.length ? next.map((option) => option.value) : undefined);
  const handleEscape = (event) => {
    if (event.key === "Escape" && event.currentTarget.getAttribute("aria-expanded") === "false") {
      event.preventBaseUIHandler();
    }
  };
  const content = /* @__PURE__ */ jsxs2(Fragment2, {
    children: [
      /* @__PURE__ */ jsx2(ComboboxEmpty2, {
        children: "No matches."
      }),
      /* @__PURE__ */ jsx2(ComboboxList2, {
        children: (option) => /* @__PURE__ */ jsxs2(ComboboxItem2, {
          value: option,
          children: [
            /* @__PURE__ */ jsx2("span", {
              className: "min-w-0 flex-1 truncate",
              children: option.label
            }),
            " ",
            /* @__PURE__ */ jsx2("span", {
              className: "text-xs text-muted-foreground tabular-nums",
              children: counts.get(option.value) ?? 0
            })
          ]
        }, option.value)
      })
    ]
  });
  return /* @__PURE__ */ jsxs2("div", {
    className: "grid gap-1.5 [@media(max-height:600px)]:gap-1",
    children: [
      /* @__PURE__ */ jsx2("span", {
        id: labelId,
        className: "text-xs font-medium text-muted-foreground",
        children: label
      }),
      filter.multiple === false ? /* @__PURE__ */ jsxs2(Combobox2, {
        items: options,
        disabled: isDisabled,
        value: selected[0] ?? null,
        onValueChange: (option) => update(option ? [option] : []),
        itemToStringLabel: (option) => option.label,
        isItemEqualToValue: (option, value) => option.value === value.value,
        children: [
          /* @__PURE__ */ jsx2(ComboboxInput2, {
            "aria-labelledby": labelId,
            "aria-describedby": describedBy,
            placeholder: "Any",
            showClear: true,
            clearLabel: `Clear ${label}`,
            onKeyDown: handleEscape
          }),
          /* @__PURE__ */ jsx2(ComboboxContent2, {
            children: content
          })
        ]
      }) : /* @__PURE__ */ jsxs2(Combobox2, {
        items: options,
        disabled: isDisabled,
        multiple: true,
        value: selected,
        onValueChange: (chosen) => update(chosen),
        itemToStringLabel: (option) => option.label,
        isItemEqualToValue: (option, value) => option.value === value.value,
        children: [
          /* @__PURE__ */ jsx2(ComboboxChips2, {
            ref: anchor,
            children: /* @__PURE__ */ jsx2(ComboboxValue2, {
              children: (chosen) => /* @__PURE__ */ jsxs2(Fragment2, {
                children: [
                  chosen.map((option) => /* @__PURE__ */ jsx2(ComboboxChip2, {
                    removeLabel: `Remove ${option.label}`,
                    children: option.label
                  }, option.value)),
                  /* @__PURE__ */ jsx2(ComboboxChipsInput2, {
                    "aria-labelledby": labelId,
                    "aria-describedby": describedBy,
                    placeholder: chosen.length ? undefined : "Any",
                    onKeyDown: handleEscape
                  }),
                  /* @__PURE__ */ jsx2(ComboboxTrigger2, {
                    "aria-label": `Show ${label} choices`,
                    "aria-describedby": describedBy,
                    className: "ms-auto shrink-0 rounded-sm outline-none focus-visible:ring-(length:--focus-line) focus-visible:ring-focus",
                    onKeyDown: handleEscape
                  })
                ]
              })
            })
          }),
          /* @__PURE__ */ jsx2(ComboboxContent2, {
            anchor,
            children: content
          })
        ]
      }),
      isDisabled && /* @__PURE__ */ jsx2("p", {
        id: reasonId,
        className: "text-xs text-muted-foreground",
        children: disabledReason
      })
    ]
  });
}
function DataGridFilters({
  table,
  label = "Filters",
  options,
  disabledReasons,
  onOpenChange
}) {
  return /* @__PURE__ */ jsxs2(Popover2, {
    onOpenChange,
    children: [
      /* @__PURE__ */ jsx2(Subscribe2, {
        source: table.atoms.columnFilters,
        children: (filters) => /* @__PURE__ */ jsxs2(PopoverTrigger2, {
          render: /* @__PURE__ */ jsx2(Button2, {
            variant: "outline"
          }),
          children: [
            /* @__PURE__ */ jsx2(ListFilterIcon, {
              "data-icon": "inline-start",
              "aria-hidden": "true"
            }),
            label,
            filters.length > 0 && /* @__PURE__ */ jsxs2(Badge2, {
              variant: "secondary",
              children: [
                filters.length,
                /* @__PURE__ */ jsx2("span", {
                  className: "sr-only",
                  children: " active"
                })
              ]
            })
          ]
        })
      }),
      /* @__PURE__ */ jsxs2(PopoverContent2, {
        align: "end",
        className: "max-h-(--available-height) w-80 max-w-(--available-width) [@media(max-height:600px)]:gap-2 [@media(max-height:600px)]:py-2",
        children: [
          /* @__PURE__ */ jsx2(PopoverHeader2, {
            children: /* @__PURE__ */ jsx2(PopoverTitle2, {
              children: label
            })
          }),
          /* @__PURE__ */ jsx2(Subscribe2, {
            source: table.atoms.columnFilters,
            children: (filters) => /* @__PURE__ */ jsxs2(Fragment2, {
              children: [
                /* @__PURE__ */ jsx2(ScrollArea2, {
                  className: "-my-1 -ms-1 -me-2.5 flex-1 border-y border-transparent data-overflow-y-start:border-t-border data-overflow-y-end:border-b-border [&>[data-slot=scroll-area-viewport]]:scroll-py-3",
                  children: /* @__PURE__ */ jsx2("div", {
                    className: "grid gap-3 py-1 ps-1 pe-2.5 group-data-has-overflow-y/scroll-area:pe-4 [@media(max-height:600px)]:gap-1.5",
                    children: table.getAllLeafColumns().map((column) => {
                      const filter = column.columnDef.meta?.filter;
                      if (!filter)
                        return null;
                      const name = getDataGridFilterLabel(column);
                      return filter.variant === "range" ? /* @__PURE__ */ jsx2(DataGridRangeFilterControl, {
                        column,
                        filter,
                        label: name,
                        disabledReason: disabledReasons?.[column.id]
                      }, column.id) : /* @__PURE__ */ jsx2(DataGridOptionsFilterControl, {
                        column,
                        filter,
                        options: getDataGridFilterOptions(column, options),
                        label: name,
                        disabledReason: disabledReasons?.[column.id]
                      }, column.id);
                    })
                  })
                }),
                /* @__PURE__ */ jsxs2(Button2, {
                  variant: "outline",
                  size: "sm",
                  disabled: filters.length === 0,
                  onClick: () => table.setColumnFilters([]),
                  children: [
                    /* @__PURE__ */ jsx2(XIcon, {
                      "aria-hidden": "true",
                      "data-icon": "inline-start"
                    }),
                    "Clear filters"
                  ]
                })
              ]
            })
          })
        ]
      })
    ]
  });
}
// src/components/data-grid/DataGridFilterSummary.tsx
import { Subscribe as Subscribe3 } from "@tanstack/react-table";
import { XIcon as XIcon2 } from "lucide-react";

// src/components/data-grid/describeDataGridFilter.ts
function describeDataGridFilter(filter, value, options) {
  if (filter.variant === "options") {
    return readDataGridOptionValues(value).map((item) => options.find((option) => option.value === item)?.label ?? item).join(", ");
  }
  const formatter = new Intl.NumberFormat(undefined, filter.format);
  const [min, max] = readDataGridRange(value);
  if (min !== null && max !== null)
    return `${formatter.format(Math.min(min, max))}–${formatter.format(Math.max(min, max))}`;
  if (min !== null)
    return `≥ ${formatter.format(min)}`;
  if (max !== null)
    return `≤ ${formatter.format(max)}`;
  return "";
}

// src/components/data-grid/DataGridFilterSummary.tsx
import { jsx as jsx3, jsxs as jsxs3, Fragment as Fragment3 } from "react/jsx-runtime";
function DataGridFilterSummary({
  table,
  label = "Active filters",
  options
}) {
  return /* @__PURE__ */ jsx3(Subscribe3, {
    source: table.atoms.columnFilters,
    children: () => {
      const active = table.getAllLeafColumns().flatMap((column) => {
        const filter = column.columnDef.meta?.filter;
        const description = filter ? describeDataGridFilter(filter, column.getFilterValue(), getDataGridFilterOptions(column, options)) : "";
        return description ? [{ column, description, name: getDataGridFilterLabel(column) }] : [];
      });
      return /* @__PURE__ */ jsx3(Fragment3, {
        children: active.length > 0 && /* @__PURE__ */ jsxs3("div", {
          className: "flex min-w-0 flex-wrap items-center gap-2",
          children: [
            /* @__PURE__ */ jsx3("ul", {
              "aria-label": label,
              className: "flex min-w-0 flex-wrap gap-x-1.5 gap-y-[max(0.375rem,calc(var(--ag-target-min)-var(--ag-tag-h)))]",
              children: active.map(({ column, description, name }) => /* @__PURE__ */ jsx3("li", {
                className: "min-w-0",
                children: /* @__PURE__ */ jsxs3(Badge2, {
                  variant: "outline",
                  className: "max-w-full overflow-visible pe-0",
                  children: [
                    /* @__PURE__ */ jsxs3("span", {
                      className: "truncate",
                      children: [
                        name,
                        ": ",
                        description
                      ]
                    }),
                    /* @__PURE__ */ jsx3(Button2, {
                      variant: "ghost",
                      size: "icon-xs",
                      className: "-me-px size-tag",
                      "aria-label": `Remove ${name} filter`,
                      onClick: () => column.setFilterValue(undefined),
                      children: /* @__PURE__ */ jsx3(XIcon2, {
                        "aria-hidden": "true"
                      })
                    })
                  ]
                })
              }, column.id))
            }),
            /* @__PURE__ */ jsxs3(Button2, {
              variant: "ghost",
              size: "xs",
              onClick: () => table.setColumnFilters([]),
              children: [
                /* @__PURE__ */ jsx3(XIcon2, {
                  "aria-hidden": "true",
                  "data-icon": "inline-start"
                }),
                "Clear filters"
              ]
            })
          ]
        })
      });
    }
  });
}
// src/components/data-grid/DataGridSelectHeader.tsx
import { Subscribe as Subscribe4 } from "@tanstack/react-table";
import { jsx as jsx4 } from "react/jsx-runtime";
function DataGridSelectHeader({
  table,
  label = "Select all filtered rows",
  density
}) {
  return /* @__PURE__ */ jsx4(Subscribe4, {
    source: table.store,
    selector: (state) => ({
      selection: state.rowSelection,
      filters: state.columnFilters,
      filter: state.globalFilter
    }),
    children: () => {
      let total = 0;
      let selected = 0;
      for (const row of table.getFilteredRowModel().flatRows) {
        if (!row.getCanSelect())
          continue;
        if (row.depth > 0 && !row.getParentRows().every((parent) => parent.getCanSelectSubRows()))
          continue;
        total += 1;
        if (row.getIsSelected())
          selected += 1;
      }
      return /* @__PURE__ */ jsx4(Checkbox2, {
        "aria-label": label,
        density,
        disabled: total === 0,
        checked: total > 0 && selected === total,
        indeterminate: selected > 0 && selected < total,
        onCheckedChange: (checked) => table.toggleAllRowsSelected(checked)
      });
    }
  });
}
// src/components/data-grid/DataGridSelectCell.tsx
import { Subscribe as Subscribe5 } from "@tanstack/react-table";
import { jsx as jsx5 } from "react/jsx-runtime";
function DataGridSelectCell({
  row,
  table,
  label,
  density,
  focusable = true
}) {
  return /* @__PURE__ */ jsx5(Subscribe5, {
    source: table.atoms.rowSelection,
    children: () => /* @__PURE__ */ jsx5(Checkbox2, {
      "aria-label": label,
      density,
      ...focusable ? {} : { tabIndex: -1 },
      checked: row.getIsSelected(),
      indeterminate: row.getIsSomeSelected(),
      disabled: !row.getCanSelect(),
      onCheckedChange: (checked) => row.toggleSelected(checked)
    })
  });
}
export {
  DataGrid2 as DataGrid,
  DataGridCells2 as DataGridCells,
  DataGridColumnHeader2 as DataGridColumnHeader,
  DataGridColumnOptions,
  DataGridFilter2 as DataGridFilter,
  DataGridFilterSummary,
  DataGridFilters,
  DataGridPagination2 as DataGridPagination,
  DataGridSelectCell,
  DataGridSelectHeader,
  constrainDataGridColumnSizing,
  dataGridFeatures2 as dataGridFeatures,
  fitDataGridColumnSizing
};
