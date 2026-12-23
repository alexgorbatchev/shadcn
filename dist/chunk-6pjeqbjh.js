import {
  ShareMeter2
} from "./chunk-mammcx1w.js";
import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Badge2
} from "./chunk-1exqqrbs.js";
import {
  take,
  pct,
  announced
} from "./chunk-v8ks0cfq.js";
import {
  paper,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/ScoreBreakdown.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ScoreBreakdown2({
  verdict,
  total,
  outOf,
  criteria,
  visibleCount,
  className,
  ...props
}) {
  const ratio = outOf === 0 ? 0 : total / outOf;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ScoreBreakdown",
    "data-slot": "score-breakdown",
    className: cn2(cn2(paper, "flex w-full max-w-sm flex-col gap-3 rounded-md p-4"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-baseline gap-2",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-2xl font-medium tracking-tight tabular-nums",
            children: total.toFixed(1)
          }),
          /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground tabular-nums"),
            children: [
              "/ ",
              outOf
            ]
          }),
          /* @__PURE__ */ jsx(Badge2, {
            variant: ratio >= 0.75 ? "success" : ratio >= 0.5 ? "warning" : "destructive",
            children: verdict
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex flex-col gap-2",
        children: take(criteria, visibleCount).map((criterion) => /* @__PURE__ */ jsxs("div", {
          className: "fade-in slide-in-from-bottom-1 animate-in fill-mode-both flex flex-col gap-1 duration-300",
          children: [
            /* @__PURE__ */ jsxs("div", {
              className: "flex items-baseline gap-2",
              children: [
                /* @__PURE__ */ jsx("span", {
                  className: "text-muted-foreground min-w-0 flex-1 truncate text-base",
                  children: criterion.label
                }),
                /* @__PURE__ */ jsxs("span", {
                  className: cn2(mono, "text-muted-foreground shrink-0"),
                  children: [
                    "×",
                    criterion.weight
                  ]
                }),
                /* @__PURE__ */ jsx("span", {
                  className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
                  children: criterion.score.toFixed(1)
                })
              ]
            }),
            /* @__PURE__ */ jsx(ShareMeter2, {
              label: `${criterion.label} score`,
              percentage: announced(pct(criterion.score, outOf)),
              valueText: `${criterion.score.toFixed(1)} of ${outOf}`
            }),
            criterion.note && /* @__PURE__ */ jsx("span", {
              className: "text-muted-foreground text-sm leading-relaxed break-words",
              children: criterion.note
            })
          ]
        }, criterion.label))
      })
    ]
  });
}

export { ScoreBreakdown2 };
