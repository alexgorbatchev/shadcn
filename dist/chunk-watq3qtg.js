import {
  AnalyticsNamedButton
} from "./chunk-5skrdbqk.js";
import {
  PopoverTrigger2
} from "./chunk-h9p7zgmt.js";

// src/components/assistant-ui/elements/ContextDisplayTrigger.tsx
import { jsx } from "react/jsx-runtime";
function ContextDisplayTrigger2(props) {
  return /* @__PURE__ */ jsx(PopoverTrigger2, {
    openOnHover: true,
    render: /* @__PURE__ */ jsx(AnalyticsNamedButton, {
      component: "ContextDisplayTrigger",
      type: "button",
      variant: "ghost",
      size: "sm",
      "data-slot": "context-display-trigger",
      className: "text-muted-foreground tabular-nums"
    }),
    ...props
  });
}

export { ContextDisplayTrigger2 };
