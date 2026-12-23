import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Button2
} from "./chunk-x6tgqrw6.js";

// src/components/assistant-ui/elements/Suggestions.tsx
import { jsx } from "react/jsx-runtime";
function Suggestions2({
  suggestions,
  selectedSuggestion,
  cycle,
  onSuggestion,
  variant = "pills",
  className,
  ...props
}) {
  const list = variant === "list";
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "Suggestions",
    "data-slot": "suggestions",
    className: cn2(cn2(list ? "flex w-full max-w-sm flex-col gap-2" : "flex max-w-md flex-wrap justify-center gap-2"), className),
    ...props,
    children: suggestions.map((suggestion) => /* @__PURE__ */ jsx(Button2, {
      type: "button",
      "aria-pressed": selectedSuggestion === suggestion,
      onClick: () => onSuggestion(suggestion),
      variant: "ghost",
      children: suggestion
    }, suggestion))
  }, cycle);
}

export { Suggestions2 };
