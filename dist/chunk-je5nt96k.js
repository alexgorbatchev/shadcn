import {
  DensityContext,
  useDensity
} from "./chunk-rjjwytbx.js";
import {
  usePortalContainer2,
  usePortalNode,
  PortalProvider2
} from "./chunk-y27kesza.js";
import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/HoverCard.tsx
import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card";
import { useDirection } from "@base-ui/react/direction-provider";
import { jsx } from "react/jsx-runtime";
function HoverCard2({
  analytics,
  ...props
}) {
  const trackedOnOpenChange = useAnalyticsCallback("HoverCard", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  return /* @__PURE__ */ jsx(PreviewCardPrimitive.Root, {
    "data-slot": "hover-card",
    ...props,
    onOpenChange: trackedOnOpenChange
  });
}
function HoverCardTrigger2({ ...props }) {
  return /* @__PURE__ */ jsx(PreviewCardPrimitive.Trigger, {
    "data-slot": "hover-card-trigger",
    ...props
  });
}
function HoverCardContent2({
  density,
  className,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 4,
  ...props
}) {
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  const container = usePortalContainer2();
  const portal = usePortalNode();
  return /* @__PURE__ */ jsx(DensityContext.Provider, {
    value: resolvedDensity,
    children: /* @__PURE__ */ jsx(PreviewCardPrimitive.Portal, {
      container,
      ref: portal.ref,
      "data-slot": "hover-card-portal",
      children: /* @__PURE__ */ jsx(PortalProvider2, {
        container: portal.node,
        children: /* @__PURE__ */ jsx(PreviewCardPrimitive.Positioner, {
          dir: direction,
          align,
          alignOffset,
          side,
          sideOffset,
          className: "isolate ",
          children: /* @__PURE__ */ jsx(PreviewCardPrimitive.Popup, {
            "data-density": resolvedDensity,
            "data-slot": "hover-card-content",
            "data-scroll": "none",
            className: (state) => cn2("w-64 origin-(--transform-origin) rounded-md bg-popover p-panel text-sm text-popover-foreground  border border-frame-edge shadow-frame outline-hidden duration-100       data-open:animate-in data-open:fade-in-0  data-closed:animate-out data-closed:fade-out-0 ", typeof className === "function" ? className(state) : className),
            ...props
          })
        })
      })
    })
  });
}

export { HoverCard2, HoverCardTrigger2, HoverCardContent2 };
