import {
  HeatGraph2
} from "./chunk-58resytq.js";

// src/components/assistant-ui/elements/ActivityGraph.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ActivityGraph2({ data, start, end, title, total, ...props }) {
  return /* @__PURE__ */ jsxs("div", {
    ...props,
    "data-testid": "ActivityGraph",
    "data-slot": "activity-graph",
    className: "flex w-full max-w-sm flex-col gap-2 rounded-md border border-frame-edge bg-card p-2 text-card-foreground shadow-frame",
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-baseline justify-between gap-2",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-base font-medium",
            children: title
          }),
          /* @__PURE__ */ jsx("span", {
            className: "font-mono text-sm text-muted-foreground tabular-nums",
            children: total
          })
        ]
      }),
      /* @__PURE__ */ jsx(HeatGraph2, {
        data,
        start,
        end,
        density: "compact",
        showMonths: false
      })
    ]
  });
}

export { ActivityGraph2 };
