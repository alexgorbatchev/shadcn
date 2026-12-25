import {
  Tabs2,
  TabsList2,
  TabsTrigger2,
  TabsContent2,
  DragDropProvider2,
  DragSource2,
  DropTarget2,
  Kanban2
} from "../../chunk-381mkqgw.js";
import {
  cn2
} from "../../chunk-sz57pn6b.js";
import"../../chunk-311evavt.js";
import"../../chunk-zx239exx.js";
import"../../chunk-7ny0vyek.js";
import"../../chunk-8ssktt4b.js";
import"../../chunk-e6hk39ev.js";
import"../../chunk-x90xmrba.js";
import"../../chunk-jpvw9xqy.js";
import {
  Button2
} from "../../chunk-6w7x45f2.js";
import {
  OptionSelect2
} from "../../chunk-twez9psk.js";
import {
  Table2,
  TableHeader2,
  TableBody2,
  TableRow2,
  TableHead2,
  TableCell2,
  TableColumnGroup2,
  TableColumn2
} from "../../chunk-73ywqgs0.js";
import"../../chunk-5mydsjp3.js";

// src/components/gantt/Gantt.tsx
import { useId, useState } from "react";
import { TZDate } from "@date-fns/tz";
import { addDays, differenceInCalendarDays, format, startOfDay } from "date-fns";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var TASK_COLUMN_WIDTH = 224;
var LABEL_INSET = 8;
var DAY_SCALE = { dayWidth: 56, tickDays: 1, tickFormat: "EEE d" };
var TIMELINE_SCALES = {
  day: DAY_SCALE,
  week: { dayWidth: 24, tickDays: 1, tickFormat: "d" },
  month: { dayWidth: 12, tickDays: 7, tickFormat: "MMM d" }
};
function TickLabel({ date, format: pattern }) {
  return /* @__PURE__ */ jsx("span", {
    className: "@container block",
    children: /* @__PURE__ */ jsx("abbr", {
      title: format(date, "PPP"),
      className: "sr-only no-underline @min-[3rem]:not-sr-only",
      children: format(date, pattern)
    })
  });
}
function Gantt({
  label,
  tasks,
  startDate,
  days = 30,
  timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone,
  onTaskSelect,
  onTaskChange,
  density
}) {
  const id = useId();
  const type = `application/x-gantt-${id.replaceAll(":", "").toLowerCase()}`;
  const [zoom, setZoom] = useState("day");
  const { dayWidth: width, tickDays, tickFormat } = TIMELINE_SCALES[zoom] ?? DAY_SCALE;
  const start = startOfDay(new TZDate(startDate, timeZone));
  const dates = Array.from({ length: days }, (_, index) => addDays(start, index));
  const ticks = Array.from({ length: Math.ceil(days / tickDays) }, (_, index) => ({
    date: addDays(start, index * tickDays),
    span: Math.min(tickDays, days - index * tickDays)
  }));
  const hasWeeks = tickDays > 1;
  const isLastTickCut = hasWeeks && days % tickDays !== 0;
  const shift = (task, delta) => {
    onTaskChange?.({
      ...task,
      start: new Date(addDays(new TZDate(task.start, timeZone), delta).getTime()),
      end: new Date(addDays(new TZDate(task.end, timeZone), delta).getTime())
    });
  };
  return /* @__PURE__ */ jsx(DragDropProvider2, {
    children: /* @__PURE__ */ jsxs("section", {
      "aria-label": label,
      "data-density": density,
      "data-scroll": "none",
      className: "grid min-w-0 gap-3",
      children: [
        /* @__PURE__ */ jsxs("div", {
          className: "flex items-center justify-between gap-3",
          children: [
            /* @__PURE__ */ jsx("h2", {
              className: "font-semibold",
              children: label
            }),
            /* @__PURE__ */ jsx(OptionSelect2, {
              "aria-label": "Timeline zoom",
              value: zoom,
              onValueChange: setZoom,
              options: [
                { value: "day", label: "Day scale" },
                { value: "week", label: "Week scale" },
                { value: "month", label: "Month scale" }
              ]
            })
          ]
        }),
        /* @__PURE__ */ jsx("div", {
          role: "region",
          "aria-label": `${label} timeline`,
          tabIndex: 0,
          className: "isolate max-h-[65vh] overflow-auto rounded-sm border border-border",
          children: /* @__PURE__ */ jsxs(Table2, {
            "aria-label": label,
            layout: "fixed",
            scrollContainer: "parent",
            style: { minWidth: TASK_COLUMN_WIDTH + days * width },
            children: [
              /* @__PURE__ */ jsxs(TableColumnGroup2, {
                children: [
                  /* @__PURE__ */ jsx(TableColumn2, {
                    width: TASK_COLUMN_WIDTH
                  }),
                  ticks.map(({ date, span }) => /* @__PURE__ */ jsx(TableColumn2, {
                    width: span * width
                  }, date.toISOString())),
                  /* @__PURE__ */ jsx(TableColumn2, {})
                ]
              }),
              /* @__PURE__ */ jsx(TableHeader2, {
                children: /* @__PURE__ */ jsxs(TableRow2, {
                  children: [
                    /* @__PURE__ */ jsx(TableHead2, {
                      scope: "col",
                      className: "sticky start-0 z-20 bg-card",
                      children: "Task"
                    }),
                    ticks.map(({ date }, index) => /* @__PURE__ */ jsx(TableHead2, {
                      scope: "col",
                      colSpan: isLastTickCut && index === ticks.length - 1 ? 2 : undefined,
                      textAlign: hasWeeks ? "start" : "center",
                      className: cn2("border-s border-border text-xs", hasWeeks ? "px-1" : "px-0"),
                      children: hasWeeks ? /* @__PURE__ */ jsx(TickLabel, {
                        date,
                        format: tickFormat
                      }) : /* @__PURE__ */ jsx("abbr", {
                        title: format(date, "PPP"),
                        className: "no-underline",
                        children: format(date, tickFormat)
                      })
                    }, date.toISOString())),
                    !isLastTickCut && /* @__PURE__ */ jsx(TableCell2, {
                      "aria-hidden": "true",
                      className: "border-s border-border px-1 py-0 text-xs font-medium text-muted-foreground",
                      children: hasWeeks && /* @__PURE__ */ jsx(TickLabel, {
                        date: addDays(start, days),
                        format: tickFormat
                      })
                    })
                  ]
                })
              }),
              /* @__PURE__ */ jsxs(TableBody2, {
                children: [
                  tasks.map((task) => {
                    const offset = differenceInCalendarDays(new TZDate(task.start, timeZone), start);
                    const duration = differenceInCalendarDays(new TZDate(task.end, timeZone), new TZDate(task.start, timeZone)) + 1;
                    const left = Math.max(0, offset);
                    const right = Math.min(days, offset + duration);
                    return /* @__PURE__ */ jsxs(TableRow2, {
                      children: [
                        /* @__PURE__ */ jsx(TableHead2, {
                          scope: "row",
                          className: "sticky start-0 z-10 bg-card",
                          children: /* @__PURE__ */ jsxs("div", {
                            className: "flex items-center gap-1",
                            children: [
                              /* @__PURE__ */ jsx(Button2, {
                                type: "button",
                                variant: "link",
                                size: "xs",
                                align: "start",
                                truncate: true,
                                title: task.title,
                                className: "-ms-1 flex-1 px-[calc(0.25rem-1px)]",
                                onClick: () => onTaskSelect(task),
                                children: task.title
                              }),
                              /* @__PURE__ */ jsx(Button2, {
                                type: "button",
                                variant: "ghost",
                                size: "icon-xs",
                                "aria-label": `Move ${task.title} one day earlier`,
                                disabled: !onTaskChange,
                                onClick: () => shift(task, -1),
                                children: /* @__PURE__ */ jsx(ArrowLeftIcon, {
                                  className: "rtl:rotate-180"
                                })
                              }),
                              /* @__PURE__ */ jsx(Button2, {
                                type: "button",
                                variant: "ghost",
                                size: "icon-xs",
                                "aria-label": `Move ${task.title} one day later`,
                                disabled: !onTaskChange,
                                onClick: () => shift(task, 1),
                                children: /* @__PURE__ */ jsx(ArrowRightIcon, {
                                  className: "rtl:rotate-180"
                                })
                              })
                            ]
                          })
                        }),
                        /* @__PURE__ */ jsx(TableCell2, {
                          colSpan: ticks.length,
                          className: "p-0",
                          children: /* @__PURE__ */ jsxs("div", {
                            className: "relative h-[calc(var(--ag-control-h)+16px)]",
                            style: { width: days * width },
                            children: [
                              /* @__PURE__ */ jsx("div", {
                                className: "absolute inset-0 grid",
                                style: { gridTemplateColumns: `repeat(${days},${width}px)` },
                                children: dates.map((date, index) => /* @__PURE__ */ jsx(DropTarget2, {
                                  "data-date": format(date, "yyyy-MM-dd"),
                                  accept: [type],
                                  canDrop: (item) => Boolean(onTaskChange) && typeof item.data === "string" && tasks.some((candidate) => candidate.id === item.data),
                                  onDrop: (item) => {
                                    const source = tasks.find((candidate) => candidate.id === item.data);
                                    if (source)
                                      shift(source, differenceInCalendarDays(date, new TZDate(source.start, timeZone)));
                                  },
                                  className: cn2("border-border data-over:bg-accent", index % tickDays === 0 && "border-s")
                                }, date.toISOString()))
                              }),
                              right > left && /* @__PURE__ */ jsxs(DragSource2, {
                                type,
                                data: task.id,
                                labels: [task.title],
                                disabled: !onTaskChange,
                                render: /* @__PURE__ */ jsx(Button2, {
                                  type: "button",
                                  variant: "secondary",
                                  align: "start",
                                  title: task.title,
                                  onClick: () => onTaskSelect(task)
                                }),
                                "aria-label": `${task.title}: ${format(new TZDate(task.start, timeZone), "PPP")} to ${format(new TZDate(task.end, timeZone), "PPP")}${task.progress === undefined ? "" : `, ${task.progress}% complete`}`,
                                className: "absolute inset-y-0 my-auto overflow-clip border border-input px-1.5 text-xs data-dragging:opacity-50",
                                style: { insetInlineStart: left * width + 2, width: (right - left) * width - 4 },
                                children: [
                                  task.progress !== undefined && /* @__PURE__ */ jsx("span", {
                                    "aria-hidden": "true",
                                    className: "absolute inset-y-0 start-0 bg-primary/15",
                                    style: { width: `${Math.max(0, Math.min(100, task.progress))}%` }
                                  }),
                                  /* @__PURE__ */ jsx("span", {
                                    className: "sticky min-w-0 truncate",
                                    style: { insetInlineStart: TASK_COLUMN_WIDTH + LABEL_INSET },
                                    children: task.title
                                  })
                                ]
                              })
                            ]
                          })
                        }),
                        /* @__PURE__ */ jsx(TableCell2, {
                          "aria-hidden": "true",
                          className: cn2("border-border p-0", !isLastTickCut && "border-s")
                        })
                      ]
                    }, task.id);
                  }),
                  !tasks.length && /* @__PURE__ */ jsx(TableRow2, {
                    children: /* @__PURE__ */ jsx(TableCell2, {
                      colSpan: ticks.length + 2,
                      children: "No tasks scheduled."
                    })
                  })
                ]
              })
            ]
          })
        })
      ]
    })
  });
}
// src/components/gantt/Roadmap.tsx
import { useState as useState2 } from "react";
import { format as format2 } from "date-fns";
import { TZDate as TZDate2 } from "@date-fns/tz";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function Roadmap({
  label,
  items,
  columns,
  startDate,
  days,
  timeZone,
  onItemsChange,
  onItemSelect,
  density
}) {
  const [view, setView] = useState2("board");
  return /* @__PURE__ */ jsxs2(Tabs2, {
    value: view,
    onValueChange: (value) => {
      if (typeof value === "string")
        setView(value);
    },
    density,
    children: [
      /* @__PURE__ */ jsxs2(TabsList2, {
        "aria-label": `${label} view`,
        children: [
          /* @__PURE__ */ jsx2(TabsTrigger2, {
            value: "board",
            children: "Board"
          }),
          /* @__PURE__ */ jsx2(TabsTrigger2, {
            value: "timeline",
            children: "Timeline"
          }),
          /* @__PURE__ */ jsx2(TabsTrigger2, {
            value: "list",
            children: "List"
          })
        ]
      }),
      /* @__PURE__ */ jsx2(TabsContent2, {
        value: "board",
        children: /* @__PURE__ */ jsx2(Kanban2, {
          label,
          items,
          columns,
          onItemsChange,
          renderItem: (item) => /* @__PURE__ */ jsx2(Button2, {
            type: "button",
            variant: "link",
            className: "-mx-1 h-auto px-[calc(0.25rem-1px)]",
            onClick: () => onItemSelect(item),
            children: item.title
          })
        })
      }),
      /* @__PURE__ */ jsx2(TabsContent2, {
        value: "timeline",
        children: /* @__PURE__ */ jsx2(Gantt, {
          label,
          tasks: items,
          startDate,
          days,
          timeZone,
          onTaskSelect: onItemSelect,
          onTaskChange: (task) => onItemsChange(items.map((item) => item.id === task.id ? task : item))
        })
      }),
      /* @__PURE__ */ jsx2(TabsContent2, {
        value: "list",
        children: /* @__PURE__ */ jsxs2(Table2, {
          "aria-label": label,
          children: [
            /* @__PURE__ */ jsx2(TableHeader2, {
              children: /* @__PURE__ */ jsxs2(TableRow2, {
                children: [
                  /* @__PURE__ */ jsx2(TableHead2, {
                    children: "Task"
                  }),
                  /* @__PURE__ */ jsx2(TableHead2, {
                    children: "Status"
                  }),
                  /* @__PURE__ */ jsx2(TableHead2, {
                    children: "Start"
                  }),
                  /* @__PURE__ */ jsx2(TableHead2, {
                    children: "End"
                  })
                ]
              })
            }),
            /* @__PURE__ */ jsx2(TableBody2, {
              children: items.map((item) => /* @__PURE__ */ jsxs2(TableRow2, {
                children: [
                  /* @__PURE__ */ jsx2(TableCell2, {
                    children: /* @__PURE__ */ jsx2(Button2, {
                      type: "button",
                      variant: "link",
                      className: "-mx-1 px-[calc(0.25rem-1px)]",
                      onClick: () => onItemSelect(item),
                      children: item.title
                    })
                  }),
                  /* @__PURE__ */ jsx2(TableCell2, {
                    children: columns.find((column) => column.id === item.columnId)?.label ?? item.columnId
                  }),
                  /* @__PURE__ */ jsx2(TableCell2, {
                    children: format2(new TZDate2(item.start, timeZone), "PP")
                  }),
                  /* @__PURE__ */ jsx2(TableCell2, {
                    children: format2(new TZDate2(item.end, timeZone), "PP")
                  })
                ]
              }, item.id))
            })
          ]
        })
      })
    ]
  });
}
export {
  Gantt,
  Roadmap
};
