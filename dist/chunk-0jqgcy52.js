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
  Button2
} from "./chunk-9b8pb1x0.js";
import {
  keepAboveKeyboard
} from "./chunk-anr3tr55.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/Dialog.tsx
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { useDirection } from "@base-ui/react/direction-provider";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { XIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function Dialog2({ analytics, ...props }) {
  const trackedOnOpenChange = useAnalyticsCallback("Dialog", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  return /* @__PURE__ */ jsx(DialogPrimitive.Root, {
    "data-slot": "dialog",
    ...props,
    onOpenChange: trackedOnOpenChange
  });
}
function DialogTrigger2({ ...props }) {
  return /* @__PURE__ */ jsx(DialogPrimitive.Trigger, {
    "data-slot": "dialog-trigger",
    ...props
  });
}
function DialogPortal2({ container, ref, children, ...props }) {
  const resolvedContainer = usePortalContainer2(container);
  const portal = usePortalNode(ref);
  return /* @__PURE__ */ jsx(DialogPrimitive.Portal, {
    "data-slot": "dialog-portal",
    container: resolvedContainer,
    ref: portal.ref,
    ...props,
    children: /* @__PURE__ */ jsx(PortalProvider2, {
      container: portal.node,
      children
    })
  });
}
function DialogClose2({ ...props }) {
  return /* @__PURE__ */ jsx(DialogPrimitive.Close, {
    "data-slot": "dialog-close",
    ...props
  });
}
function DialogOverlay2({ density, className, ...props }) {
  const resolvedDensity = useDensity(density);
  return /* @__PURE__ */ jsx(DialogPrimitive.Backdrop, {
    forceRender: true,
    "data-density": resolvedDensity,
    "data-slot": "dialog-overlay",
    className: (state) => cn2("fixed inset-0 isolate bg-backdrop duration-120 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function DialogContent2({
  density,
  className,
  children,
  showCloseButton = true,
  size = "default",
  ref,
  ...props
}) {
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  const popupRef = useMergedRefs(ref, keepAboveKeyboard);
  return /* @__PURE__ */ jsx(DensityContext.Provider, {
    value: resolvedDensity,
    children: /* @__PURE__ */ jsxs(DialogPortal2, {
      children: [
        /* @__PURE__ */ jsx(DialogOverlay2, {}),
        /* @__PURE__ */ jsxs(DialogPrimitive.Popup, {
          ref: popupRef,
          dir: direction,
          "data-density": resolvedDensity,
          "data-slot": "dialog-content",
          "data-scroll": "none",
          "data-close-button": showCloseButton ? "" : undefined,
          className: (state) => cn2("fixed inset-x-0 top-(--visible-top,0px) bottom-(--visible-bottom,0px) flex min-h-0 w-full flex-col gap-panel overscroll-contain bg-popover p-panel text-sm text-popover-foreground border border-frame-edge shadow-frame transition-none duration-120 outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none", "data-close-button:[&>[data-slot=dialog-title]:first-child]:min-h-control-sm data-close-button:[&>[data-slot=dialog-title]:first-child]:pt-[max(0px,calc((var(--ag-control-h)-2px-1lh)/2))] data-close-button:[&>[data-slot=dialog-title]:first-child]:pe-[calc(var(--ag-control-h)+0.75rem)]", size === "fullscreen" ? "h-(--visible-height,100dvh) max-h-(--visible-height,100dvh) max-w-none rounded-none" : cn2("m-auto h-fit max-h-[calc(var(--visible-height,100dvh)-2rem)] max-w-[calc(100%-2rem)] rounded-md", size === "wide" ? "sm:max-w-xl" : size === "narrow" ? "sm:max-w-48" : "sm:max-w-sm"), typeof className === "function" ? className(state) : className),
          ...props,
          children: [
            children,
            showCloseButton && /* @__PURE__ */ jsxs(DialogPrimitive.Close, {
              "data-slot": "dialog-close",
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
function DialogHeader2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "dialog-header",
    className: cn2("flex shrink-0 flex-col gap-1 in-data-close-button:min-h-control-sm in-data-close-button:pt-[max(0px,calc((var(--ag-control-h)-2px-var(--ag-text)*1.375)/2))] in-data-close-button:pe-[calc(var(--ag-control-h)+0.75rem)]", className),
    ...props
  });
}
function DialogFooter2({
  density,
  className,
  showCloseButton = false,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-density": density,
    "data-slot": "dialog-footer",
    className: cn2("-mx-panel -mb-panel flex shrink-0 flex-wrap justify-end gap-2 rounded-b-md border-t bg-muted/50 p-panel", className),
    ...props,
    children: [
      children,
      showCloseButton && /* @__PURE__ */ jsxs(DialogPrimitive.Close, {
        render: /* @__PURE__ */ jsx(Button2, {
          variant: "outline"
        }),
        children: [
          /* @__PURE__ */ jsx(XIcon, {
            "aria-hidden": "true",
            "data-icon": "inline-start"
          }),
          "Close"
        ]
      })
    ]
  });
}
function DialogTitle2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(DialogPrimitive.Title, {
    "data-density": density,
    "data-slot": "dialog-title",
    className: (state) => cn2("text-base leading-snug font-medium", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function DialogDescription2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(DialogPrimitive.Description, {
    "data-density": density,
    "data-slot": "dialog-description",
    className: (state) => cn2("text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", typeof className === "function" ? className(state) : className),
    ...props
  });
}

export { Dialog2, DialogTrigger2, DialogPortal2, DialogClose2, DialogOverlay2, DialogContent2, DialogHeader2, DialogFooter2, DialogTitle2, DialogDescription2 };
