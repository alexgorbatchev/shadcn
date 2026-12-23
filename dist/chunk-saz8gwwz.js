import {
  ShareMeter2
} from "./chunk-mammcx1w.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-j96rq7kq.js";
import {
  pct,
  announced
} from "./chunk-v8ks0cfq.js";
import {
  paper,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/QuotaBanner.tsx
import { CircleArrowUpIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function QuotaBanner2({
  used,
  limit,
  unit,
  resetsIn,
  upgradeLabel,
  onUpgrade,
  className,
  ...props
}) {
  const left = Math.max(0, limit - used);
  const ratio = limit === 0 ? 0 : used / limit;
  const exhausted = limit > 0 && left === 0;
  const tight = !exhausted && ratio >= 0.9;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "QuotaBanner",
    "data-slot": "quota-banner",
    className: cn2(cn2(paper, "flex w-full max-w-sm flex-col gap-2.5 rounded-md p-3.5"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-baseline gap-2",
        children: [
          /* @__PURE__ */ jsxs("span", {
            className: cn2("text-base font-medium", exhausted && "text-destructive", tight && "text-warning"),
            children: [
              left,
              " ",
              unit,
              " left"
            ]
          }),
          /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground ms-auto tabular-nums"),
            children: [
              "resets in ",
              resetsIn
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx(ShareMeter2, {
        label: `${unit} used`,
        percentage: announced(pct(used, limit)),
        valueText: `${used} of ${limit} ${unit} used`,
        tone: exhausted ? "destructive" : tight ? "warning" : "muted"
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-wrap items-center justify-between gap-2",
        children: [
          /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground tabular-nums"),
            children: [
              used,
              " of ",
              limit,
              " used"
            ]
          }),
          /* @__PURE__ */ jsxs(Button2, {
            type: "button",
            onClick: onUpgrade,
            variant: "default",
            children: [
              /* @__PURE__ */ jsx(CircleArrowUpIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }),
              upgradeLabel
            ]
          })
        ]
      })
    ]
  });
}

export { QuotaBanner2 };
