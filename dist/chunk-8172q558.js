import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  ShareMeter2
} from "./chunk-qp0jks4a.js";
import {
  formatTokenCount
} from "./chunk-nzas8r5v.js";
import {
  pct,
  announced
} from "./chunk-v8ks0cfq.js";
import {
  card,
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/CostMeter.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function CostMeter2({ runCost, sessionCost, lines, ...props }) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "CostMeter",
    "data-slot": "cost-meter",
    className: cn2(card, "max-w-sm gap-2"),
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
            className: "text-sm text-muted-foreground",
            children: "this run"
          }),
          /* @__PURE__ */ jsxs("span", {
            className: "ms-auto text-sm text-muted-foreground tabular-nums",
            children: [
              sessionCost,
              " session"
            ]
          })
        ]
      }),
      lines.length > 0 && /* @__PURE__ */ jsx("div", {
        className: "flex flex-col gap-2",
        children: lines.map((line) => /* @__PURE__ */ jsxs("div", {
          className: "flex flex-col gap-1",
          children: [
            /* @__PURE__ */ jsxs("div", {
              className: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5",
              children: [
                /* @__PURE__ */ jsx("span", {
                  className: "min-w-0 grow truncate text-base",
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
                      className: cn2(mono, "shrink-0 tabular-nums"),
                      children: line.cost
                    })
                  ]
                })
              ]
            }),
            /* @__PURE__ */ jsx(ShareMeter2, {
              label: `${line.model} cost share`,
              percentage: pct(line.share, 1),
              valueText: `${announced(pct(line.share, 1))}% of run cost`
            })
          ]
        }, line.model))
      })
    ]
  });
}

export { CostMeter2 };
