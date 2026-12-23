import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  take
} from "./chunk-v8ks0cfq.js";
import {
  paper,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/MathBlock.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function MathBlock2({ label, steps, visibleSteps, ...props }) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "MathBlock",
    "data-slot": "math-block",
    className: cn2(paper, "flex w-full max-w-sm flex-col gap-2 rounded-md p-2"),
    ...props,
    children: [
      label && /* @__PURE__ */ jsx("span", {
        className: cn2(mono, "text-muted-foreground"),
        children: label
      }),
      take(steps, visibleSteps).map((step, i) => /* @__PURE__ */ jsxs("div", {
        className: "fade-in slide-in-from-bottom-1 animate-in fill-mode-both flex flex-col gap-1 duration-300",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-foreground/90 overflow-x-auto py-1 text-center font-serif text-[17px] leading-relaxed italic",
            children: step.expression
          }),
          step.note && /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground text-center"),
            children: step.note
          })
        ]
      }, i))
    ]
  });
}

export { MathBlock2 };
