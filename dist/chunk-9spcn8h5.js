import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  Button2
} from "./chunk-9b8pb1x0.js";
import {
  indexIn
} from "./chunk-v8ks0cfq.js";
import {
  card,
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/Onboarding.tsx
import { ArrowRightIcon, SkipForwardIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function Onboarding2({ steps, index, onNext, onSkip, className, ...props }) {
  const current = indexIn(steps, index);
  const step = steps[current];
  if (!step)
    return null;
  const last = current >= steps.length - 1;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "Onboarding",
    "data-slot": "onboarding",
    className: cn2(card, "max-w-sm gap-panel", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "fade-in animate-in flex flex-col gap-2 duration-300",
        children: [
          /* @__PURE__ */ jsxs("span", {
            className: "text-sm text-muted-foreground tabular-nums",
            children: [
              current + 1,
              " of ",
              steps.length
            ]
          }),
          /* @__PURE__ */ jsx("span", {
            className: "text-lg font-medium",
            children: step.title
          }),
          /* @__PURE__ */ jsx("p", {
            className: "text-muted-foreground text-base leading-relaxed break-words",
            children: step.body
          }),
          /* @__PURE__ */ jsx("code", {
            className: cn2(mono, "rounded-sm border border-border bg-secondary p-2 whitespace-pre-wrap wrap-anywhere"),
            children: step.example
          })
        ]
      }, current),
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-2",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "me-auto flex gap-1.5",
            children: steps.map((_, i) => /* @__PURE__ */ jsx("span", {
              "aria-hidden": true,
              className: cn2("h-1 rounded-full transition-all duration-300 motion-reduce:transition-none", i === current ? "w-4 bg-primary" : "w-1 bg-muted-foreground")
            }, i))
          }),
          /* @__PURE__ */ jsxs(Button2, {
            type: "button",
            onClick: onSkip,
            variant: "ghost",
            children: [
              /* @__PURE__ */ jsx(SkipForwardIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start",
                className: "rtl:rotate-180"
              }),
              "Skip"
            ]
          }),
          /* @__PURE__ */ jsxs(Button2, {
            type: "button",
            onClick: onNext,
            variant: "default",
            children: [
              /* @__PURE__ */ jsx(ArrowRightIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start",
                className: "rtl:rotate-180"
              }),
              last ? "Start" : "Next"
            ]
          })
        ]
      })
    ]
  });
}

export { Onboarding2 };
