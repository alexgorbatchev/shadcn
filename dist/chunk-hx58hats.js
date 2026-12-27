import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/assistant-ui/elements/PanelHeader.tsx
import { jsx } from "react/jsx-runtime";
var layout = "flex w-full min-w-0 items-center gap-2.5 px-panel-sm py-control-y text-start text-base";
function PanelHeader2({ component, isOpen, onToggle, children }) {
  if (!onToggle)
    return /* @__PURE__ */ jsx("div", {
      "data-testid": "PanelHeader",
      "data-slot": "panel-header",
      className: layout,
      children
    });
  return /* @__PURE__ */ jsx(AnalyticsButton, {
    component,
    type: "button",
    "data-testid": "PanelHeader",
    "data-slot": "panel-header",
    "aria-expanded": isOpen,
    onClick: onToggle,
    className: cn2(layout, "group/trigger min-h-[max(var(--ag-control-h),var(--ag-target-min))] cursor-pointer transition-colors outline-none hover:bg-foreground/[0.03] focus-visible:ring-(length:--focus-line) focus-visible:ring-focus focus-visible:ring-inset motion-reduce:transition-none", "rounded-t-[max(0px,calc(var(--radius-md)-1px))] last:rounded-b-[max(0px,calc(var(--radius-md)-1px))]"),
    children
  });
}

export { PanelHeader2 };
