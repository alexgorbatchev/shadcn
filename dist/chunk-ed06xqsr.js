import {
  AnalyticsNamedButton
} from "./chunk-12prn4e2.js";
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
      variant: "outline",
      size: "sm",
      "data-slot": "context-display-trigger",
      className: "text-muted-foreground tabular-nums hover:border-ring hover:bg-background aria-expanded:border-ring aria-expanded:bg-background"
    }),
    ...props
  });
}

export { ContextDisplayTrigger2 };
