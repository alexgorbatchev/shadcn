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
  useDirection2
} from "./chunk-jpvw9xqy.js";
import {
  Button2
} from "./chunk-9b8pb1x0.js";
import {
  keepAboveKeyboard
} from "./chunk-anr3tr55.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/Sheet.tsx
import { XIcon } from "lucide-react";
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { jsx, jsxs } from "react/jsx-runtime";
function Sheet2({ analytics, ...props }) {
  const trackedOnOpenChange = useAnalyticsCallback("Sheet", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  return /* @__PURE__ */ jsx(SheetPrimitive.Root, {
    "data-slot": "sheet",
    ...props,
    onOpenChange: trackedOnOpenChange
  });
}
function SheetTrigger2({ ...props }) {
  return /* @__PURE__ */ jsx(SheetPrimitive.Trigger, {
    "data-slot": "sheet-trigger",
    ...props
  });
}
function SheetClose2({ ...props }) {
  return /* @__PURE__ */ jsx(SheetPrimitive.Close, {
    "data-slot": "sheet-close",
    ...props
  });
}
function SheetPortal({ container, ref, children, ...props }) {
  const resolvedContainer = usePortalContainer2(container);
  const portal = usePortalNode(ref);
  return /* @__PURE__ */ jsx(SheetPrimitive.Portal, {
    "data-slot": "sheet-portal",
    container: resolvedContainer,
    ref: portal.ref,
    ...props,
    children: /* @__PURE__ */ jsx(PortalProvider2, {
      container: portal.node,
      children
    })
  });
}
function SheetOverlay({ density, className, ...props }) {
  const resolvedDensity = useDensity(density);
  return /* @__PURE__ */ jsx(SheetPrimitive.Backdrop, {
    "data-density": resolvedDensity,
    "data-slot": "sheet-overlay",
    className: (state) => cn2("fixed inset-0  bg-backdrop transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function SheetContent2({
  density,
  className,
  children,
  side = "right",
  showCloseButton = true,
  width,
  style,
  ref,
  ...props
}) {
  const resolvedDensity = useDensity(density);
  const direction = useDirection2();
  const popupRef = useMergedRefs(ref, keepAboveKeyboard);
  const sheetWidth = typeof width === "number" ? `${width}px` : width;
  return /* @__PURE__ */ jsx(DensityContext.Provider, {
    value: resolvedDensity,
    children: /* @__PURE__ */ jsxs(SheetPortal, {
      children: [
        /* @__PURE__ */ jsx(SheetOverlay, {}),
        /* @__PURE__ */ jsxs(SheetPrimitive.Popup, {
          ref: popupRef,
          dir: direction,
          "data-density": resolvedDensity,
          "data-slot": "sheet-content",
          "data-scroll": "none",
          "data-side": side,
          "data-close-button": showCloseButton ? "" : undefined,
          "data-sized": sheetWidth === undefined ? undefined : "",
          style: sheetWidth === undefined ? style : (state) => {
            const sized = {
              ...typeof style === "function" ? style(state) : style,
              "--sheet-width": sheetWidth
            };
            return sized;
          },
          className: (state) => cn2("fixed flex max-h-(--visible-height,none) flex-col gap-panel bg-popover bg-clip-padding text-sm text-popover-foreground shadow-frame border border-frame-edge transition duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-(--visible-bottom,0px) data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:top-(--visible-top,0px) data-[side=left]:bottom-(--visible-bottom,0px) data-[side=left]:left-0 data-[side=left]:h-(--visible-height,100%) data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:top-(--visible-top,0px) data-[side=right]:bottom-(--visible-bottom,0px) data-[side=right]:right-0 data-[side=right]:h-(--visible-height,100%) data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-(--visible-top,0px) data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm data-[side=left]:data-sized:w-[min(var(--sheet-width),100%)] data-[side=left]:data-sized:max-w-none data-[side=right]:data-sized:w-[min(var(--sheet-width),100%)] data-[side=right]:data-sized:max-w-none", typeof className === "function" ? className(state) : className),
          ...props,
          children: [
            children,
            showCloseButton && /* @__PURE__ */ jsxs(SheetPrimitive.Close, {
              "data-slot": "sheet-close",
              render: /* @__PURE__ */ jsx(Button2, {
                variant: "outline",
                className: "absolute top-panel end-panel [--target-large:min(44px,calc(2*var(--ag-panel-padding)+var(--ag-control-h)-2px))]",
                size: "icon-sm",
                hitArea: "large"
              }),
              children: [
                /* @__PURE__ */ jsx(XIcon, {}),
                /* @__PURE__ */ jsx("span", {
                  className: "sr-only",
                  children: "Close"
                })
              ]
            })
          ]
        })
      ]
    })
  });
}
function SheetHeader2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "sheet-header",
    className: cn2("flex flex-col gap-0.5 p-panel in-data-close-button:min-h-[calc(2*var(--ag-panel-padding)+var(--ag-control-h)-2px)] in-data-close-button:pt-[calc(var(--ag-panel-padding)+max(0px,(var(--ag-control-h)-2px-var(--ag-text)*1.375)/2))] in-data-close-button:pe-[calc(var(--ag-panel-padding)+var(--ag-control-h)+0.75rem)]", className),
    ...props
  });
}
function SheetFooter2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "sheet-footer",
    className: cn2("mt-auto flex flex-col gap-2 p-panel", className),
    ...props
  });
}
function SheetTitle2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(SheetPrimitive.Title, {
    "data-density": density,
    "data-slot": "sheet-title",
    className: (state) => cn2("text-base leading-snug font-medium text-foreground", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function SheetDescription2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(SheetPrimitive.Description, {
    "data-density": density,
    "data-slot": "sheet-description",
    className: (state) => cn2("text-sm text-muted-foreground", typeof className === "function" ? className(state) : className),
    ...props
  });
}

export { Sheet2, SheetTrigger2, SheetClose2, SheetContent2, SheetHeader2, SheetFooter2, SheetTitle2, SheetDescription2 };
