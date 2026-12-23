import {
  AnalyticsButton
} from "./chunk-tcefvfr8.js";
import {
  PopoverTrigger2
} from "./chunk-bf8kbj33.js";

// src/components/assistant-ui/elements/ContextDisplayTrigger.tsx
import { jsx } from "react/jsx-runtime";
function ContextDisplayTrigger2(props) {
  return /* @__PURE__ */ jsx(PopoverTrigger2, {
    openOnHover: true,
    render: /* @__PURE__ */ jsx(AnalyticsButton, {
      component: "ContextDisplayTrigger",
      type: "button",
      "data-slot": "context-display-trigger",
      className: "relative touch-target inline-flex h-control-sm items-center gap-control-gap rounded-sm px-control-x text-sm text-muted-foreground tabular-nums outline-none hover:bg-muted hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50"
    }),
    ...props
  });
}

export { ContextDisplayTrigger2 };
