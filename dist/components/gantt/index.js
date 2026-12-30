import {
  ScrollBar2
} from "../../chunk-7wk38yar.js";
import {
  cn2
} from "../../chunk-0crpymmr.js";
import"../../chunk-s691tkj6.js";
import"../../chunk-311evavt.js";
import"../../chunk-y9ggfthm.js";
import {
  Tabs2,
  TabsList2,
  TabsTrigger2,
  TabsContent2,
  DragDropProvider2,
  DragSource2,
  DropTarget2,
  Kanban2
} from "../../chunk-zg7d4p00.js";
import"../../chunk-r4m2rwnx.js";
import"../../chunk-sngtcwn2.js";
import"../../chunk-rjjwytbx.js";
import"../../chunk-y27kesza.js";
import"../../chunk-jpvw9xqy.js";
import {
  Button2
} from "../../chunk-9b8pb1x0.js";
import {
  OptionSelect2
} from "../../chunk-t8c4e6ah.js";
import {
  Table2,
  TableHeader2,
  TableBody2,
  TableRow2,
  TableHead2,
  TableCell2,
  TableColumnGroup2,
  TableColumn2
} from "../../chunk-a90g1v5c.js";
import"../../chunk-7rgee5rs.js";

// src/components/gantt/Gantt.tsx
import { useId, useState } from "react";
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import { TZDate } from "@date-fns/tz";
import { addDays, differenceInCalendarDays, format, startOfDay } from "date-fns";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var TASK_COLUMN_WIDTH = "var(--gantt-task-width)";
function revealTimelineBar(viewport, taskColumn, bar) {
  const bounds = viewport.getBoundingClientRect();
  const box = bar.getBoundingClientRect();
  const rtl = getComputedStyle(viewport).direction === "rtl";
  const contentLeft = bounds.left + viewport.clientLeft;
  const contentRight = contentLeft + viewport.clientWidth;
  const taskWidth = taskColumn.getBoundingClientRect().width;
  const start = rtl ? contentRight - taskWidth - box.right : box.left - contentLeft - taskWidth;
  const available = viewport.clientWidth - taskWidth;
  const delta = start < 0 || box.width > available ? start - 2 : Math.max(0, start + box.width + 2 - available);
  if (delta !== 0)
    viewport.scrollLeft += rtl ? -delta : delta;
}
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
              className: "min-w-0 font-semibold wrap-anywhere",
              children: label
            }),
            /* @__PURE__ */ jsx("div", {
              className: "w-44 max-w-[75%] shrink-0",
              children: /* @__PURE__ */ jsx(OptionSelect2, {
                width: "full",
                "aria-label": "Timeline zoom",
                value: zoom,
                onValueChange: setZoom,
                options: [
                  { value: "day", label: "Day scale" },
                  { value: "week", label: "Week scale" },
                  { value: "month", label: "Month scale" }
                ]
              })
            })
          ]
        }),
        /* @__PURE__ */ jsxs(ScrollAreaPrimitive.Root, {
          className: "group/timeline relative min-w-0",
          children: [
            /* @__PURE__ */ jsx(ScrollAreaPrimitive.Viewport, {
              role: "region",
              "aria-label": `${label} timeline`,
              "data-gantt-timeline": "",
              tabIndex: 0,
              className: "@container isolate max-h-[65vh] w-full overflow-auto rounded-sm border border-border group-data-has-overflow-x/timeline:pb-3 group-data-has-overflow-y/timeline:pe-3",
              children: /* @__PURE__ */ jsxs(Table2, {
                "aria-label": label,
                layout: "fixed",
                scrollContainer: "parent",
                className: "border-separate border-spacing-0 border-border [--gantt-task-width:min(224px,45cqw)] group-data-has-overflow-x/timeline:border-b",
                style: { minWidth: `calc(${TASK_COLUMN_WIDTH} + ${days * width}px)` },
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
                    className: "[&_tr>*]:border-b",
                    children: /* @__PURE__ */ jsxs(TableRow2, {
                      children: [
                        /* @__PURE__ */ jsx(TableHead2, {
                          scope: "col",
                          className: "sticky start-0 z-20 border-e border-border bg-card",
                          children: "Task"
                        }),
                        ticks.map(({ date, span }) => /* @__PURE__ */ jsx(TableHead2, {
                          scope: "col",
                          colSpan: span < tickDays ? 2 : undefined,
                          textAlign: hasWeeks ? "start" : "center",
                          className: cn2("border-border text-xs", span === tickDays && "border-e", hasWeeks ? "px-1" : "px-0"),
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
                          className: "px-1 py-0 text-xs font-medium text-muted-foreground",
                          children: hasWeeks && /* @__PURE__ */ jsx(TickLabel, {
                            date: addDays(start, days),
                            format: tickFormat
                          })
                        })
                      ]
                    })
                  }),
                  /* @__PURE__ */ jsxs(TableBody2, {
                    className: "[&_tr:not(:last-child)>*]:border-b",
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
                              className: "sticky start-0 z-10 border-e border-border bg-card",
                              children: /* @__PURE__ */ jsxs("div", {
                                className: "flex items-center gap-1 @max-[25rem]:flex-wrap @max-[25rem]:py-1",
                                children: [
                                  /* @__PURE__ */ jsx(Button2, {
                                    type: "button",
                                    variant: "link",
                                    size: "xs",
                                    align: "start",
                                    truncate: true,
                                    title: task.title,
                                    className: "-ms-1 flex-1 px-[calc(0.25rem-1px)] @max-[25rem]:flex-[0_0_100%]",
                                    onClick: () => onTaskSelect(task),
                                    children: task.title
                                  }),
                                  /* @__PURE__ */ jsx(Button2, {
                                    type: "button",
                                    variant: "outline",
                                    size: "icon-xs",
                                    hitArea: "large",
                                    "aria-label": `Move ${task.title} one day earlier`,
                                    disabled: !onTaskChange,
                                    onClick: () => shift(task, -1),
                                    children: /* @__PURE__ */ jsx(ArrowLeftIcon, {
                                      className: "rtl:rotate-180"
                                    })
                                  }),
                                  /* @__PURE__ */ jsx(Button2, {
                                    type: "button",
                                    variant: "outline",
                                    size: "icon-xs",
                                    hitArea: "large",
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
                              className: "relative h-[calc(var(--ag-control-h)+16px)] p-0",
                              children: /* @__PURE__ */ jsxs("div", {
                                className: "absolute inset-0 grid",
                                style: { gridTemplateColumns: `repeat(${days},${width}px)` },
                                children: [
                                  dates.map((date, index) => /* @__PURE__ */ jsx(DropTarget2, {
                                    "data-date": format(date, "yyyy-MM-dd"),
                                    accept: [type],
                                    canDrop: (item) => Boolean(onTaskChange) && typeof item.data === "string" && tasks.some((candidate) => candidate.id === item.data),
                                    onDrop: (item) => {
                                      const source = tasks.find((candidate) => candidate.id === item.data);
                                      if (source)
                                        shift(source, differenceInCalendarDays(date, new TZDate(source.start, timeZone)));
                                    },
                                    className: cn2("border-border data-over:bg-accent", (index + 1) % tickDays === 0 && "border-e")
                                  }, date.toISOString())),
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
                                    onFocus: (event) => {
                                      const bar = event.currentTarget;
                                      const viewport = bar.closest("[data-gantt-timeline]");
                                      const taskColumn = bar.closest("tr")?.querySelector("th");
                                      if (viewport && taskColumn)
                                        revealTimelineBar(viewport, taskColumn, bar);
                                    },
                                    className: "group/gantt-bar absolute inset-y-0 my-auto min-h-[calc(1lh+12px)] overflow-clip border border-input p-0 text-xs focus-visible:border-input focus-visible:ring-0 data-dragging:opacity-50",
                                    style: { insetInlineStart: left * width + 2, width: (right - left) * width - 4 },
                                    children: [
                                      task.progress !== undefined && /* @__PURE__ */ jsx("span", {
                                        "aria-hidden": "true",
                                        className: "absolute inset-x-[3px] bottom-[3px]",
                                        children: /* @__PURE__ */ jsx("span", {
                                          className: "block h-[3px] bg-primary forced-colors:bg-[Highlight]",
                                          style: { width: `${Math.max(0, Math.min(100, task.progress))}%` }
                                        })
                                      }),
                                      /* @__PURE__ */ jsx("span", {
                                        "data-slot": "gantt-bar-focus",
                                        className: "@container/gantt-bar sticky start-(--gantt-task-width) flex h-full w-full max-w-[calc(100cqw-var(--gantt-task-width)-4px)] items-center rounded-xs px-1.5 group-focus-visible/gantt-bar:outline-(length:--focus-line) group-focus-visible/gantt-bar:-outline-offset-2 group-focus-visible/gantt-bar:outline-focus forced-colors:group-focus-visible/gantt-bar:outline-[Highlight]",
                                        children: /* @__PURE__ */ jsx("span", {
                                          className: cn2("hidden min-w-0 truncate @min-[3rem]/gantt-bar:block", task.progress !== undefined && "pb-1"),
                                          children: task.title
                                        })
                                      })
                                    ]
                                  })
                                ]
                              })
                            }),
                            /* @__PURE__ */ jsx(TableCell2, {
                              "aria-hidden": "true",
                              className: "p-0"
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
            }),
            /* @__PURE__ */ jsx(ScrollBar2, {
              orientation: "horizontal",
              className: "mx-0.5 mb-0.5"
            }),
            /* @__PURE__ */ jsx(ScrollBar2, {
              className: "me-0.5 my-0.5"
            }),
            /* @__PURE__ */ jsx(ScrollAreaPrimitive.Corner, {})
          ]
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
