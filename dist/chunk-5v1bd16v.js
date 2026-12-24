import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  ShareMeter2
} from "./chunk-8d3kcfqw.js";
import {
  formatTokenCount
} from "./chunk-nzas8r5v.js";
import {
  pct,
  announced
} from "./chunk-v8ks0cfq.js";
import {
  paper,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/CostMeter.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function CostMeter2({ runCost, sessionCost, lines, ...props }) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "CostMeter",
    "data-slot": "cost-meter",
    className: cn2(paper, "flex w-full max-w-sm flex-col gap-2 rounded-md p-2"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-baseline gap-2",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-2xl font-medium tracking-tight tabular-nums",
            children: runCost
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground"),
            children: "this run"
          }),
          /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground ms-auto tabular-nums"),
            children: [
              sessionCost,
              " session"
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex w-full flex-col gap-1",
        children: lines.map((line) => {
          const width = pct(line.share, 1);
          if (announced(width) === 0)
            return null;
          return /* @__PURE__ */ jsx(ShareMeter2, {
            label: `${line.model} cost share`,
            percentage: width,
            valueText: `${announced(width)}% of run cost`
          }, line.model);
        })
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex flex-col gap-1.5",
        children: lines.map((line) => /* @__PURE__ */ jsxs("div", {
          className: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5",
          children: [
            /* @__PURE__ */ jsx("span", {
              className: "text-foreground/75 min-w-0 grow truncate text-base",
              children: line.model
            }),
            /* @__PURE__ */ jsxs("span", {
              className: "ms-auto flex min-w-0 items-baseline gap-2",
              children: [
                /* @__PURE__ */ jsxs("span", {
                  className: cn2(mono, "text-muted-foreground truncate tabular-nums"),
                  children: [
                    formatTokenCount(line.inputTokens),
                    " in · ",
                    formatTokenCount(line.outputTokens),
                    " out"
                  ]
                }),
                /* @__PURE__ */ jsx("span", {
                  className: cn2(mono, "text-foreground/75 shrink-0 tabular-nums"),
                  children: line.cost
                })
              ]
            })
          ]
        }, line.model))
      })
    ]
  });
}

export { CostMeter2 };
