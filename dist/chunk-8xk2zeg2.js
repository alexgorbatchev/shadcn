import {
  cn2
} from "./chunk-en44w1pn.js";

// src/components/assistant-ui/elements/OptionText.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function OptionText2({ option, isPadded = false }) {
  return /* @__PURE__ */ jsxs("span", {
    "data-testid": "OptionText",
    className: cn2("flex min-w-0 flex-1 flex-col gap-0.5", isPadded && "p-2"),
    children: [
      /* @__PURE__ */ jsx("span", {
        className: "text-lg break-words",
        children: option.label
      }),
      option.description ? /* @__PURE__ */ jsx("span", {
        className: "text-base text-muted-foreground break-words",
        children: option.description
      }) : null
    ]
  });
}

export { OptionText2 };
