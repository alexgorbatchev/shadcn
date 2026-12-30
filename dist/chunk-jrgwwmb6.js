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
} from "./chunk-0crpymmr.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/Popover.tsx
import { useDirection } from "@base-ui/react/direction-provider";
import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { jsx } from "react/jsx-runtime";
function Popover2({
  analytics,
  ...props
}) {
  const trackedOnOpenChange = useAnalyticsCallback("Popover", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  return /* @__PURE__ */ jsx(PopoverPrimitive.Root, {
    "data-slot": "popover",
    ...props,
    onOpenChange: trackedOnOpenChange
  });
}
function PopoverTrigger2({ ...props }) {
  return /* @__PURE__ */ jsx(PopoverPrimitive.Trigger, {
    "data-slot": "popover-trigger",
    ...props
  });
}
function PopoverContent2({
  density,
  className,
  align = "center",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  fit = "panel",
  ...props
}) {
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  const container = usePortalContainer2();
  const portal = usePortalNode();
  return /* @__PURE__ */ jsx(DensityContext.Provider, {
    value: resolvedDensity,
    children: /* @__PURE__ */ jsx(PopoverPrimitive.Portal, {
      container,
      ref: portal.ref,
      children: /* @__PURE__ */ jsx(PortalProvider2, {
        container: portal.node,
        children: /* @__PURE__ */ jsx(PopoverPrimitive.Positioner, {
          dir: direction,
          align,
          alignOffset,
          side,
          sideOffset,
          className: "isolate ",
          children: /* @__PURE__ */ jsx(PopoverPrimitive.Popup, {
            dir: direction,
            "data-density": resolvedDensity,
            "data-slot": "popover-content",
            "data-scroll": "none",
            className: (state) => cn2("flex origin-(--transform-origin) flex-col overflow-clip gap-panel-sm rounded-md bg-popover text-sm text-popover-foreground border border-frame-edge shadow-frame outline-hidden duration-120 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none", fit === "panel" ? "w-72 p-panel-sm" : "w-max max-w-(--available-width)", typeof className === "function" ? className(state) : className),
            ...props
          })
        })
      })
    })
  });
}
function PopoverHeader2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "popover-header",
    className: cn2("flex flex-col gap-0.5 text-sm", className),
    ...props
  });
}
function PopoverTitle2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(PopoverPrimitive.Title, {
    "data-density": density,
    "data-slot": "popover-title",
    className: (state) => cn2("font-medium", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function PopoverDescription2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(PopoverPrimitive.Description, {
    "data-density": density,
    "data-slot": "popover-description",
    className: (state) => cn2("text-muted-foreground", typeof className === "function" ? className(state) : className),
    ...props
  });
}

export { Popover2, PopoverTrigger2, PopoverContent2, PopoverHeader2, PopoverTitle2, PopoverDescription2 };
