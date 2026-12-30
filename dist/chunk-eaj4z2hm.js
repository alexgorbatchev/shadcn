import {
  getStrokeColor,
  getMeterTone
} from "./chunk-d053cav2.js";
import {
  useContextDisplay
} from "./chunk-vef1ngbe.js";
import {
  IconText2
} from "./chunk-z3wcfch9.js";
import {
  ShareMeter2
} from "./chunk-2zx7gzct.js";
import {
  formatTokenCount
} from "./chunk-nzas8r5v.js";

// src/components/assistant-ui/elements/ContextDisplayValue.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ContextDisplayValue2({ variant }) {
  const { percent, totalTokens, modelContextWindow } = useContextDisplay();
  if (variant === "text")
    return /* @__PURE__ */ jsxs("span", {
      "data-testid": "ContextDisplayValue",
      className: "font-mono tabular-nums",
      children: [
        formatTokenCount(totalTokens),
        " / ",
        formatTokenCount(modelContextWindow)
      ]
    });
  if (variant === "bar")
    return /* @__PURE__ */ jsxs("span", {
      "data-testid": "ContextDisplayValue",
      className: "flex items-center gap-1.5",
      children: [
        /* @__PURE__ */ jsx(ShareMeter2, {
          label: "Context window used",
          percentage: percent,
          tone: getMeterTone(percent),
          size: "compact"
        }),
        /* @__PURE__ */ jsxs("span", {
          className: "tabular-nums",
          children: [
            formatTokenCount(totalTokens),
            " (",
            Math.round(percent),
            "%)"
          ]
        })
      ]
    });
  return /* @__PURE__ */ jsxs(IconText2, {
    "data-testid": "ContextDisplayValue",
    line: "text",
    gap: "sm",
    startEnhancer: /* @__PURE__ */ jsxs("svg", {
      "aria-hidden": "true",
      width: 18,
      height: 18,
      viewBox: "0 0 18 18",
      className: "size-3.5 -rotate-90",
      children: [
        /* @__PURE__ */ jsx("circle", {
          cx: 9,
          cy: 9,
          r: 7.75,
          fill: "none",
          strokeWidth: 2.5,
          className: "stroke-track"
        }),
        /* @__PURE__ */ jsx("circle", {
          cx: 9,
          cy: 9,
          r: 7.75,
          pathLength: 100,
          fill: "none",
          strokeWidth: 2.5,
          strokeLinecap: "round",
          strokeDasharray: 100,
          strokeDashoffset: 100 - percent,
          className: getStrokeColor(percent)
        })
      ]
    }),
    className: "font-mono tabular-nums",
    children: [
      Math.round(percent),
      "%"
    ]
  });
}

export { ContextDisplayValue2 };
