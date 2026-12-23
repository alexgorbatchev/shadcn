import {
  useAnalyticsCallback
} from "./chunk-5mydsjp3.js";

// src/components/Collapsible.tsx
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
import { jsx } from "react/jsx-runtime";
function Collapsible2({ analytics, ...props }) {
  const trackedOnOpenChange = useAnalyticsCallback("Collapsible", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  return /* @__PURE__ */ jsx(CollapsiblePrimitive.Root, {
    "data-slot": "collapsible",
    ...props,
    onOpenChange: trackedOnOpenChange
  });
}
function CollapsibleTrigger2({ ...props }) {
  return /* @__PURE__ */ jsx(CollapsiblePrimitive.Trigger, {
    "data-slot": "collapsible-trigger",
    ...props
  });
}
function CollapsibleContent2({ ...props }) {
  return /* @__PURE__ */ jsx(CollapsiblePrimitive.Panel, {
    "data-slot": "collapsible-content",
    ...props
  });
}

export { Collapsible2, CollapsibleTrigger2, CollapsibleContent2 };
