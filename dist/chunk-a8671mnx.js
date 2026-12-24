import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  EmptyState3
} from "./chunk-7rb1cjs0.js";
import {
  take
} from "./chunk-v8ks0cfq.js";
import {
  card
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/MathBlock.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function MathBlock2({ label, steps, visibleSteps, ...props }) {
  const shown = take(steps, visibleSteps);
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "MathBlock",
    "data-slot": "math-block",
    className: cn2(card, "max-w-sm gap-2"),
    ...props,
    children: [
      label && /* @__PURE__ */ jsx("span", {
        className: "text-sm text-muted-foreground",
        children: label
      }),
      shown.length === 0 && /* @__PURE__ */ jsx(EmptyState3, {
        title: "No steps yet",
        description: "Each step appears here as it is worked out."
      }),
      shown.map((step, i) => /* @__PURE__ */ jsxs("div", {
        className: "fade-in slide-in-from-bottom-1 animate-in fill-mode-both flex flex-col gap-1 duration-300",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-foreground overflow-x-auto py-1 text-center font-serif text-lg leading-relaxed italic",
            children: step.expression
          }),
          step.note && /* @__PURE__ */ jsx("span", {
            className: "text-center text-sm text-muted-foreground",
            children: step.note
          })
        ]
      }, i))
    ]
  });
}

export { MathBlock2 };
