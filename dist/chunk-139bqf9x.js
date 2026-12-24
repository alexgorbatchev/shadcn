import {
  useDensity
} from "./chunk-e6hk39ev.js";
import {
  HEAT_GRAPH_COLOR_SCALE
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/HeatGraph.tsx
import {
  Root,
  Grid,
  Cell,
  DayLabels,
  MonthLabels,
  Legend,
  LegendLevel,
  Tooltip,
  DAY_SHORT,
  MONTH_SHORT
} from "heat-graph";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function HeatGraph2({ data, start, end, density, showMonths = true }) {
  const resolvedDensity = useDensity(density);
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
                  children: ({ cell }) => /* @__PURE__ */ jsx(Cell, {
                    "data-slot": "assistant-heat-cell",
                    "aria-label": String(cell.count) + " contributions on " + cell.date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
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
            children: () => /* @__PURE__ */ jsx(LegendLevel, {
              "data-slot": "assistant-heat-legend-level"
            })
          }),
          /* @__PURE__ */ jsx("span", {
            children: "More"
          })
        ]
      }),
      /* @__PURE__ */ jsx(Tooltip, {
        role: "tooltip",
        "data-slot": "assistant-heat-tooltip",
        children: ({ cell }) => /* @__PURE__ */ jsxs(Fragment, {
          children: [
            /* @__PURE__ */ jsxs("strong", {
              children: [
                cell.count,
                " contributions"
              ]
            }),
            " on",
            " ",
            cell.date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
          ]
        })
      })
    ]
  });
}

export { HeatGraph2 };
