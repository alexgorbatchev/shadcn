import {
  useDensity
} from "./chunk-e6hk39ev.js";
import {
  HEAT_GRAPH_COLOR_SCALE
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/HeatGraph.tsx
import { useState } from "react";
import {
  Root,
  Grid,
  Cell,
  DayLabels,
  MonthLabels,
  Legend,
  LegendLevel,
  DAY_SHORT,
  MONTH_SHORT
} from "heat-graph";
import { jsx, jsxs } from "react/jsx-runtime";
function firstDate(start) {
  if (start === undefined)
    return;
  const date = typeof start === "string" ? new Date(/^\d{4}-\d{2}-\d{2}$/.test(start) ? `${start}T00:00:00` : start) : start;
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
var arrowSteps = new Map([
  ["ArrowLeft", [-1, 0]],
  ["ArrowRight", [1, 0]],
  ["ArrowUp", [0, -1]],
  ["ArrowDown", [0, 1]]
]);
function navigateCells(event) {
  if (!(event.target instanceof HTMLElement))
    return;
  const { row, column } = event.target.dataset;
  const step = arrowSteps.get(event.key);
  if (!step || row === undefined || column === undefined)
    return;
  const [x, y] = step;
  const horizontal = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
  event.preventDefault();
  event.currentTarget.querySelector(`[data-column="${Number(column) + x * horizontal}"][data-row="${Number(row) + y}"]`)?.focus();
}
function describeDate(date) {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
function HeatGraph2({ data, start, end, density, showMonths = true }) {
  const resolvedDensity = useDensity(density);
  const startDay = firstDate(start);
  const firstRow = startDay === undefined ? 0 : (startDay.getDay() + 6) % 7;
  const [hovered, setHovered] = useState();
  const [focused, setFocused] = useState();
  const active = hovered ?? focused;
  return /* @__PURE__ */ jsxs(Root, {
    "data-testid": "HeatGraph",
    "data-slot": "assistant-heat-root",
    "data-density": resolvedDensity,
    role: "group",
    "aria-label": "Contributions",
    data: [...data],
    start,
    end,
    weekStart: "monday",
    colorScale: HEAT_GRAPH_COLOR_SCALE,
    children: [
      /* @__PURE__ */ jsx("div", {
        "data-slot": "assistant-heat-scroll",
        children: /* @__PURE__ */ jsxs("div", {
          "data-slot": "assistant-heat-body",
          children: [
            showMonths ? /* @__PURE__ */ jsx("div", {
              "data-slot": "assistant-heat-months",
              children: /* @__PURE__ */ jsx(MonthLabels, {
                children: ({ label, totalWeeks }) => label.column > 0 && totalWeeks - label.column > 1 ? /* @__PURE__ */ jsx("span", {
                  "data-slot": "assistant-heat-month",
                  style: { left: String(label.column / totalWeeks * 100) + "%" },
                  children: MONTH_SHORT[label.month]
                }) : null
              })
            }) : null,
            /* @__PURE__ */ jsxs("div", {
              "data-slot": "assistant-heat-row",
              children: [
                /* @__PURE__ */ jsx("div", {
                  "data-slot": "assistant-heat-days",
                  children: /* @__PURE__ */ jsx(DayLabels, {
                    children: ({ label }) => /* @__PURE__ */ jsx("span", {
                      "data-slot": "assistant-heat-day",
                      children: label.row % 2 === 0 ? DAY_SHORT[label.dayOfWeek] : ""
                    })
                  })
                }),
                /* @__PURE__ */ jsx(Grid, {
                  "data-slot": "assistant-heat-grid",
                  onKeyDown: navigateCells,
                  children: ({ cell }) => (!startDay || cell.date >= startDay) && /* @__PURE__ */ jsx(Cell, {
                    "data-slot": "assistant-heat-cell",
                    "data-level": cell.level,
                    "data-row": cell.row,
                    "data-column": cell.column,
                    role: "img",
                    tabIndex: cell.column === 0 && cell.row === firstRow ? 0 : -1,
                    "aria-label": `${cell.count} contributions on ${describeDate(cell.date)}`,
                    onFocus: () => setFocused(cell),
                    onBlur: () => setFocused(undefined),
                    onMouseEnter: () => setHovered(cell),
                    onMouseLeave: () => setHovered(undefined)
                  })
                })
              ]
            })
          ]
        })
      }),
      /* @__PURE__ */ jsxs("div", {
        "data-slot": "assistant-heat-legend",
        children: [
          /* @__PURE__ */ jsx("span", {
            children: "Less"
          }),
          /* @__PURE__ */ jsx(Legend, {
            children: ({ item }) => /* @__PURE__ */ jsx(LegendLevel, {
              "data-slot": "assistant-heat-legend-level",
              "data-level": item.level
            })
          }),
          /* @__PURE__ */ jsx("span", {
            children: "More"
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        "data-slot": "assistant-heat-readout",
        children: active && /* @__PURE__ */ jsxs("span", {
          role: "tooltip",
          "data-slot": "assistant-heat-tooltip",
          children: [
            /* @__PURE__ */ jsxs("strong", {
              children: [
                active.count,
                " contributions"
              ]
            }),
            " on ",
            describeDate(active.date)
          ]
        })
      })
    ]
  });
}

export { HeatGraph2 };
