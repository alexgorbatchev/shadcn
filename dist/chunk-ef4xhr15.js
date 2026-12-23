import {
  useDensity
} from "./chunk-e6hk39ev.js";
import {
  usePortalContainer2,
  usePortalNode,
  PortalProvider2
} from "./chunk-y27kesza.js";
import {
  useDirection2
} from "./chunk-jpvw9xqy.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/hooks/useMediaQuery.ts
import { useMemo, useSyncExternalStore } from "react";
function useMediaQuery2(query) {
  const media = useMemo(() => typeof window === "undefined" || !("matchMedia" in window) ? undefined : window.matchMedia(query), [query]);
  return useSyncExternalStore((listener) => {
    media?.addEventListener("change", listener);
    return () => media?.removeEventListener("change", listener);
  }, () => media?.matches ?? false, () => false);
}

// src/components/Drawer.tsx
import { useMemo as useMemo2 } from "react";

// src/drawer/DrawerContext.ts
import { createContext } from "react";
var DrawerContext = createContext(null);

// src/hooks/useDrawer.ts
import { useContext } from "react";
function useDrawer() {
  const context = useContext(DrawerContext);
  if (!context) {
    throw new Error("useDrawer must be used within a Drawer.");
  }
  return context;
}

// src/components/Drawer.tsx
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import { jsx, jsxs } from "react/jsx-runtime";
function Drawer2({
  analytics,
  modal = true,
  showSwipeHandle = false,
  snapPoints,
  swipeDirection = "down",
  ...props
}) {
  const trackedOnOpenChange = useAnalyticsCallback("Drawer", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  const hasSnapPoints = snapPoints != null && snapPoints.length > 0;
  const contextValue = useMemo2(() => ({ hasSnapPoints, modal, showSwipeHandle, swipeDirection }), [hasSnapPoints, modal, showSwipeHandle, swipeDirection]);
  return /* @__PURE__ */ jsx(DrawerContext.Provider, {
    value: contextValue,
    children: /* @__PURE__ */ jsx(DrawerPrimitive.Root, {
      "data-slot": "drawer",
      modal,
      snapPoints,
      swipeDirection,
      ...props,
      onOpenChange: trackedOnOpenChange
    })
  });
}
function DrawerTrigger2({ ...props }) {
  return /* @__PURE__ */ jsx(DrawerPrimitive.Trigger, {
    "data-slot": "drawer-trigger",
    ...props
  });
}
function DrawerPortal2({ container, ref, children, ...props }) {
  const resolvedContainer = usePortalContainer2(container);
  const portal = usePortalNode(ref);
  return /* @__PURE__ */ jsx(DrawerPrimitive.Portal, {
    "data-slot": "drawer-portal",
    container: resolvedContainer,
    ref: portal.ref,
    ...props,
    children: /* @__PURE__ */ jsx(PortalProvider2, {
      container: portal.node,
      children
    })
  });
}
function DrawerClose2({ ...props }) {
  return /* @__PURE__ */ jsx(DrawerPrimitive.Close, {
    "data-slot": "drawer-close",
    ...props
  });
}
function DrawerOverlay2({ density, className, ...props }) {
  const resolvedDensity = useDensity(density);
  return /* @__PURE__ */ jsx(DrawerPrimitive.Backdrop, {
    "data-density": resolvedDensity,
    "data-slot": "drawer-overlay",
    className: (state) => cn2("fixed inset-0  min-h-dvh bg-backdrop opacity-[max(var(--drawer-overlay-min-opacity,0),calc(1-var(--drawer-swipe-progress)))] transition-opacity duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] select-none data-ending-style:pointer-events-none data-ending-style:opacity-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-snap-points:[--drawer-overlay-min-opacity:0.5] data-starting-style:opacity-0 data-swiping:duration-0  supports-[-webkit-touch-callout:none]:absolute", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function DrawerSwipeHandle2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "drawer-swipe-handle",
    "aria-hidden": "true",
    className: cn2("relative flex shrink-0 cursor-grab transition-opacity duration-200 group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-nested-drawer-swiping/drawer-popup:opacity-100 group-data-[swipe-axis=x]/drawer-popup:absolute group-data-[swipe-axis=x]/drawer-popup:inset-y-0 group-data-[swipe-axis=x]/drawer-popup:z-10 group-data-[swipe-axis=x]/drawer-popup:h-full group-data-[swipe-axis=x]/drawer-popup:w-2.5 group-data-[swipe-axis=x]/drawer-popup:items-center group-data-[swipe-axis=x]/drawer-popup:justify-center group-data-[swipe-axis=y]/drawer-popup:h-3 group-data-[swipe-axis=y]/drawer-popup:w-full group-data-[swipe-axis=y]/drawer-popup:justify-center group-data-[swipe-direction=down]/drawer-popup:items-end group-data-[swipe-direction=left]/drawer-popup:right-0 group-data-[swipe-direction=right]/drawer-popup:left-0 group-data-[swipe-direction=up]/drawer-popup:order-last group-data-[swipe-direction=up]/drawer-popup:items-start after:block after:shrink-0 after:rounded-full after:bg-muted after:transition-opacity after:duration-150 group-data-[swipe-axis=x]/drawer-popup:after:h-24 group-data-[swipe-axis=x]/drawer-popup:after:w-1 group-data-[swipe-axis=x]/drawer-popup:after:opacity-0 group-data-[swipe-axis=x]/drawer-popup:hover:after:opacity-100 group-data-[swipe-axis=x]/drawer-popup:group-data-swiping/drawer-popup:after:opacity-100 group-data-[swipe-axis=y]/drawer-popup:after:h-1 group-data-[swipe-axis=y]/drawer-popup:after:w-24 active:cursor-grabbing", className),
    ...props
  });
}
function DrawerContent2({ density, className, children, ...props }) {
  const resolvedDensity = useDensity(density);
  const direction = useDirection2();
  const { hasSnapPoints, modal, showSwipeHandle, swipeDirection } = useDrawer();
  const swipeAxis = swipeDirection === "down" || swipeDirection === "up" ? "y" : "x";
  return /* @__PURE__ */ jsxs(DrawerPortal2, {
    "data-slot": "drawer-portal",
    children: [
      modal === true && /* @__PURE__ */ jsx(DrawerOverlay2, {
        "data-snap-points": hasSnapPoints ? "" : undefined
      }),
      /* @__PURE__ */ jsx(DrawerPrimitive.Viewport, {
        dir: direction,
        "data-slot": "drawer-viewport",
        "data-modal": modal,
        className: "pointer-events-none fixed inset-0  select-none data-[modal=true]:pointer-events-auto",
        children: /* @__PURE__ */ jsxs(DrawerPrimitive.Popup, {
          "data-density": resolvedDensity,
          "data-slot": "drawer-popup",
          "data-scroll": "none",
          "data-swipe-axis": swipeAxis,
          "data-snap-points": hasSnapPoints ? "" : undefined,
          className: (state) => cn2("group/drawer-popup pointer-events-auto fixed  m-(--drawer-inset,0px) flex h-(--drawer-content-height) max-h-(--drawer-content-max-height,none) min-h-0 w-(--drawer-content-width,auto) transform-[translate3d(var(--translate-x,0px),var(--translate-y,0px),0)] flex-col border border-frame-edge shadow-frame bg-popover text-sm text-popover-foreground transition-[transform,height,opacity,filter] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform outline-none select-none [interpolate-size:allow-keywords] data-[swipe-direction=down]:rounded-t-md data-[swipe-direction=down]:border-t data-[swipe-direction=left]:rounded-r-md data-[swipe-direction=left]:border-r data-[swipe-direction=right]:rounded-l-md data-[swipe-direction=right]:border-l data-[swipe-direction=up]:rounded-b-md data-[swipe-direction=up]:border-b", "data-nested-drawer-open:overflow-hidden data-nested-drawer-open:brightness-95", "after:pointer-events-none after:absolute after:bg-(--drawer-bleed-background,var(--color-popover)) data-[swipe-axis=x]:after:inset-y-0 data-[swipe-axis=x]:after:w-(--bleed) data-[swipe-axis=y]:after:inset-x-0 data-[swipe-axis=y]:after:h-(--bleed) data-[swipe-direction=down]:after:top-full data-[swipe-direction=left]:after:right-full data-[swipe-direction=right]:after:left-full data-[swipe-direction=up]:after:bottom-full", "[--drawer-content-height:var(--drawer-height,auto)] data-[swipe-axis=x]:[--drawer-content-width:75%] data-[swipe-axis=y]:[--drawer-content-max-height:calc(100dvh-6rem)] data-[swipe-axis=y]:data-snap-points:[--drawer-content-height:100dvh] data-[swipe-axis=x]:sm:[--drawer-content-width:24rem]", "[--bleed:3rem] [--peek:1rem] [--stack-height:var(--drawer-frontmost-height,var(--drawer-height,0px))] [--stack-peek-offset:max(0px,calc((var(--nested-drawers)-var(--stack-progress))*var(--peek)))] [--stack-progress:clamp(0,var(--drawer-swipe-progress),1)] [--stack-shrink:0]", "data-ending-style:transform-(--closed-transform) data-ending-style:opacity-[0.9999] data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-nested-drawer-swiping:duration-0 data-ending-style:data-nested-drawer-swiping:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-starting-style:transform-(--closed-transform) data-swiping:duration-0 data-ending-style:data-swiping:duration-[calc(var(--drawer-swipe-strength)*400ms)]", "data-[swipe-axis=y]:inset-x-0 data-[swipe-axis=y]:data-nested-drawer-open:h-(--stack-height)", "data-[swipe-axis=x]:inset-y-0 data-[swipe-axis=x]:flex-row", "data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:origin-bottom data-[swipe-direction=down]:[--closed-transform:translate3d(0,calc(100%+var(--drawer-inset,0px)+2px),0)] data-[swipe-direction=down]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)-var(--stack-peek-offset)-(var(--stack-shrink)*var(--stack-height)))]", "data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:origin-top data-[swipe-direction=up]:[--closed-transform:translate3d(0,calc(-100%-var(--drawer-inset,0px)-2px),0)] data-[swipe-direction=up]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)+var(--stack-peek-offset)+(var(--stack-shrink)*var(--stack-height)))]", "data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:origin-left data-[swipe-direction=left]:[--closed-transform:translate3d(calc(-100%-var(--drawer-inset,0px)-2px),0,0)] data-[swipe-direction=left]:[--translate-x:calc(var(--drawer-swipe-movement-x)+var(--stack-peek-offset)+(var(--stack-shrink)*100%))]", "data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:origin-right data-[swipe-direction=right]:[--closed-transform:translate3d(calc(100%+var(--drawer-inset,0px)+2px),0,0)] data-[swipe-direction=right]:[--translate-x:calc(var(--drawer-swipe-movement-x)-var(--stack-peek-offset)-(var(--stack-shrink)*100%))]", typeof className === "function" ? className(state) : className),
          ...props,
          children: [
            showSwipeHandle && /* @__PURE__ */ jsx(DrawerSwipeHandle2, {}),
            /* @__PURE__ */ jsx(DrawerPrimitive.Content, {
              "data-slot": "drawer-content",
              "data-scroll": "none",
              "data-clip": "none",
              className: "flex min-h-0 flex-1 flex-col overflow-hidden overscroll-contain rounded-[inherit] transition-opacity duration-300 ease-out select-text group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-nested-drawer-swiping/drawer-popup:opacity-100 group-data-swiping/drawer-popup:select-none",
              children
            })
          ]
        })
      })
    ]
  });
}
function DrawerHeader2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "drawer-header",
    className: cn2("flex shrink-0 flex-col gap-0.5 p-panel pb-0 group-data-[swipe-axis=y]/drawer-popup:text-center md:gap-0.5 md:text-start md:group-data-[swipe-axis=y]/drawer-popup:text-start", className),
    ...props
  });
}
function DrawerFooter2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "drawer-footer",
    className: cn2("mt-auto flex shrink-0 flex-col gap-2 p-panel pt-0", className),
    ...props
  });
}
function DrawerTitle2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(DrawerPrimitive.Title, {
    "data-density": density,
    "data-slot": "drawer-title",
    className: (state) => cn2(" text-base font-medium text-foreground", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function DrawerDescription2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(DrawerPrimitive.Description, {
    "data-density": density,
    "data-slot": "drawer-description",
    className: (state) => cn2("text-sm text-balance text-muted-foreground", typeof className === "function" ? className(state) : className),
    ...props
  });
}

export { useMediaQuery2, Drawer2, DrawerTrigger2, DrawerPortal2, DrawerClose2, DrawerOverlay2, DrawerSwipeHandle2, DrawerContent2, DrawerHeader2, DrawerFooter2, DrawerTitle2, DrawerDescription2 };
