import {
  PopoverContent2,
  PopoverTitle2
} from "./chunk-w30s75e2.js";
import {
  getPercentColor,
  getContextSegments
} from "./chunk-2ewx9qdn.js";
import {
  useContextDisplay
} from "./chunk-f3f76m3p.js";
import {
  ShareMeter2
} from "./chunk-mammcx1w.js";
import {
  formatTokenCount
} from "./chunk-nzas8r5v.js";

// src/components/assistant-ui/elements/ContextDisplayContent.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ContextDisplayContent2({ side = "top" }) {
  const { usage, totalTokens, percent, modelContextWindow } = useContextDisplay();
  const segments = getContextSegments(usage);
  return /* @__PURE__ */ jsxs(PopoverContent2, {
    side,
    sideOffset: 8,
    "data-slot": "context-display-popover",
    children: [
      /* @__PURE__ */ jsx(PopoverTitle2, {
        children: "Context usage"
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-2 text-sm",
        children: [
          /* @__PURE__ */ jsxs("div", {
            className: "flex items-baseline justify-between gap-4 whitespace-nowrap",
            children: [
              /* @__PURE__ */ jsxs("span", {
                className: getPercentColor(percent),
                children: [
                  Math.round(percent),
                  "% full"
                ]
              }),
              /* @__PURE__ */ jsxs("span", {
                className: "font-mono tabular-nums",
                children: [
                  formatTokenCount(totalTokens),
                  " / ",
                  formatTokenCount(modelContextWindow)
                ]
              })
            ]
          }),
          /* @__PURE__ */ jsx(ShareMeter2, {
            label: "Context window used",
            percentage: percent,
            tone: percent > 85 ? "destructive" : percent >= 65 ? "warning" : "primary"
          }),
          segments.length > 0 && /* @__PURE__ */ jsx("div", {
            className: "grid gap-1",
            children: segments.map((segment) => /* @__PURE__ */ jsxs("div", {
              className: "flex items-baseline justify-between gap-4",
              children: [
                /* @__PURE__ */ jsx("span", {
                  className: "text-muted-foreground",
                  children: segment.label
                }),
                /* @__PURE__ */ jsx("span", {
                  className: "font-mono tabular-nums",
                  children: formatTokenCount(segment.tokens)
                })
              ]
            }, segment.label))
          })
        ]
      })
    ]
  });
}

export { ContextDisplayContent2 };
