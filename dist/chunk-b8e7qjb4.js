import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Button2
} from "./chunk-4je1rgy2.js";
import {
  indexIn
} from "./chunk-v8ks0cfq.js";
import {
  paper,
  field,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/Onboarding.tsx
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
    className: cn2(cn2(paper, "flex w-full max-w-sm flex-col gap-4 rounded-md p-5"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "fade-in animate-in flex flex-col gap-2 duration-300",
        children: [
          /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground tabular-nums"),
            children: [
              current + 1,
              " of ",
              steps.length
            ]
          }),
          /* @__PURE__ */ jsx("span", {
            className: "text-[15px] font-medium tracking-tight",
            children: step.title
          }),
          /* @__PURE__ */ jsx("p", {
            className: "text-muted-foreground text-base leading-relaxed break-words",
            children: step.body
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2(field, "text-muted-foreground rounded-md px-3 py-2 text-base leading-relaxed"),
            children: step.example
          })
        ]
      }, current),
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-2",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "flex gap-1.5",
            children: steps.map((_, i) => /* @__PURE__ */ jsx("span", {
              "aria-hidden": true,
              className: cn2("h-1 rounded-full transition-all duration-300 motion-reduce:transition-none", i === current ? "bg-foreground/60 w-4" : "bg-foreground/15 w-1")
            }, i))
          }),
          /* @__PURE__ */ jsx(Button2, {
            type: "button",
            onClick: onSkip,
            variant: "ghost",
            children: "Skip"
          }),
          /* @__PURE__ */ jsx(Button2, {
            type: "button",
            onClick: onNext,
            variant: "default",
            children: last ? "Start" : "Next"
          })
        ]
      })
    ]
  });
}

export { Onboarding2 };
