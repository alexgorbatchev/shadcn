import {
  Tabs2,
  TabsList2,
  TabsTrigger2,
  TabsContent2,
  DragDropProvider2,
  DragSource2,
  DropTarget2,
  Kanban2
} from "../../chunk-k94mcwka.js";
import"../../chunk-en44w1pn.js";
import"../../chunk-311evavt.js";
import"../../chunk-20a3wkm0.js";
import"../../chunk-7ny0vyek.js";
import"../../chunk-8ssktt4b.js";
import"../../chunk-e6hk39ev.js";
import"../../chunk-x90xmrba.js";
import"../../chunk-jpvw9xqy.js";
import {
  Button2
} from "../../chunk-3bh94gze.js";
import {
  OptionSelect2
} from "../../chunk-5art8jaf.js";
import {
  Table2,
  TableHeader2,
  TableBody2,
  TableRow2,
  TableHead2,
  TableCell2
} from "../../chunk-hbjqhn6a.js";
import"../../chunk-5mydsjp3.js";

// src/components/gantt/Gantt.tsx
import { useId, useState } from "react";
import { TZDate } from "@date-fns/tz";
import { addDays, differenceInCalendarDays, format, startOfDay } from "date-fns";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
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
  const width = zoom === "day" ? 48 : zoom === "week" ? 24 : 12;
  const start = startOfDay(new TZDate(startDate, timeZone));
  const dates = Array.from({ length: days }, (_, index) => addDays(start, index));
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
          className: "max-h-[65vh] overflow-auto rounded-sm border border-border",
          children: /* @__PURE__ */ jsxs(Table2, {
            "aria-label": label,
            children: [
              /* @__PURE__ */ jsx(TableHeader2, {
                children: /* @__PURE__ */ jsxs(TableRow2, {
                  children: [
                    /* @__PURE__ */ jsx(TableHead2, {
                      scope: "col",
                      className: "sticky start-0 z-20 min-w-56 bg-card",
                      children: "Task"
                    }),
                    dates.map((date) => /* @__PURE__ */ jsx(TableHead2, {
                      scope: "col",
                      className: "px-0 text-center text-xs",
                      style: { minWidth: width, width },
                      children: /* @__PURE__ */ jsx("abbr", {
                        title: format(date, "PPP"),
                        children: format(date, zoom === "day" ? "EEE d" : "d")
                      })
                    }, date.toISOString()))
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
                                className: "min-w-0 flex-1 justify-start px-0",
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
                                children: /* @__PURE__ */ jsx(ArrowLeftIcon, {})
                              }),
                              /* @__PURE__ */ jsx(Button2, {
                                type: "button",
                                variant: "ghost",
                                size: "icon-xs",
                                "aria-label": `Move ${task.title} one day later`,
                                disabled: !onTaskChange,
                                onClick: () => shift(task, 1),
                                children: /* @__PURE__ */ jsx(ArrowRightIcon, {})
                              })
                            ]
                          })
                        }),
                        /* @__PURE__ */ jsx(TableCell2, {
                          colSpan: days,
                          className: "p-0",
                          children: /* @__PURE__ */ jsxs("div", {
                            className: "relative h-14",
                            style: { width: days * width },
                            children: [
                              /* @__PURE__ */ jsx("div", {
                                className: "absolute inset-0 grid",
                                style: { gridTemplateColumns: `repeat(${days},${width}px)` },
                                children: dates.map((date) => /* @__PURE__ */ jsx(DropTarget2, {
                                  "data-date": format(date, "yyyy-MM-dd"),
                                  accept: [type],
                                  canDrop: (item) => Boolean(onTaskChange) && typeof item.data === "string" && tasks.some((candidate) => candidate.id === item.data),
                                  onDrop: (item) => {
                                    const source = tasks.find((candidate) => candidate.id === item.data);
                                    if (source)
                                      shift(source, differenceInCalendarDays(date, new TZDate(source.start, timeZone)));
                                  },
                                  className: "border-s border-border data-over:bg-accent"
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
                                  onClick: () => onTaskSelect(task)
                                }),
                                "aria-label": `${task.title}: ${format(new TZDate(task.start, timeZone), "PPP")} to ${format(new TZDate(task.end, timeZone), "PPP")}${task.progress === undefined ? "" : `, ${task.progress}% complete`}`,
                                className: "absolute top-2 overflow-hidden border border-border px-2 text-xs data-dragging:opacity-50",
                                style: { insetInlineStart: left * width + 2, width: (right - left) * width - 4 },
                                children: [
                                  task.progress !== undefined && /* @__PURE__ */ jsx("span", {
                                    "aria-hidden": "true",
                                    className: "absolute inset-y-0 start-0 bg-primary/15",
                                    style: { width: `${Math.max(0, Math.min(100, task.progress))}%` }
                                  }),
                                  /* @__PURE__ */ jsx("span", {
                                    className: "relative truncate",
                                    children: task.title
                                  })
                                ]
                              })
                            ]
                          })
                        })
                      ]
                    }, task.id);
                  }),
                  !tasks.length && /* @__PURE__ */ jsx(TableRow2, {
                    children: /* @__PURE__ */ jsx(TableCell2, {
                      colSpan: days + 1,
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
            className: "h-auto px-0",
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
