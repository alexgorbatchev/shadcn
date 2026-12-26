import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  HeatGraph2
} from "./chunk-zkf1th6a.js";
import {
  card
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ActivityGraph.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ActivityGraph2({ data, start, end, title, total, ...props }) {
  return /* @__PURE__ */ jsxs("div", {
    ...props,
    "data-testid": "ActivityGraph",
    "data-slot": "activity-graph",
    className: cn2(card, "max-w-sm gap-2"),
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-baseline justify-between gap-2",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-base font-medium",
            children: title
          }),
          /* @__PURE__ */ jsx("span", {
            className: "text-sm text-muted-foreground tabular-nums",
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
