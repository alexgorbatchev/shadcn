import {
  cn2
} from "./chunk-0crpymmr.js";

// src/components/Card.tsx
import { Children, isValidElement } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { cva } from "class-variance-authority";

// src/hooks/useCardSpotlight.ts
import { useCallback, useEffect, useRef } from "react";
var SPOTLIGHT_X = "--card-spotlight-x";
var SPOTLIGHT_Y = "--card-spotlight-y";
function observeLayoutChanges(element, onChange) {
  const resizeObserver = new ResizeObserver(onChange);
  resizeObserver.observe(element);
  window.addEventListener("scroll", onChange, { capture: true, passive: true });
  window.addEventListener("resize", onChange, { passive: true });
  return () => {
    resizeObserver.disconnect();
    window.removeEventListener("scroll", onChange, { capture: true });
    window.removeEventListener("resize", onChange);
  };
}
function useCardSpotlight() {
  const frameRef = useRef(0);
  const pointerRef = useRef({ clientX: 0, clientY: 0 });
  const stopObservingRef = useRef(null);
  const scheduleUpdate = useCallback((element) => {
    if (frameRef.current !== 0) {
      return;
    }
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      const { clientX, clientY } = pointerRef.current;
      const bounds = element.getBoundingClientRect();
      element.style.setProperty(SPOTLIGHT_X, `${Math.round(clientX - bounds.left)}px`);
      element.style.setProperty(SPOTLIGHT_Y, `${Math.round(clientY - bounds.top)}px`);
    });
  }, []);
  const stopTracking = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
    stopObservingRef.current?.();
    stopObservingRef.current = null;
  }, []);
  useEffect(() => stopTracking, [stopTracking]);
  const onPointerMove = useCallback((event) => {
    pointerRef.current = { clientX: event.clientX, clientY: event.clientY };
    const element = event.currentTarget;
    stopObservingRef.current ??= observeLayoutChanges(element, () => scheduleUpdate(element));
    scheduleUpdate(element);
  }, [scheduleUpdate]);
  const onPointerLeave = useCallback((event) => {
    stopTracking();
    event.currentTarget.style.removeProperty(SPOTLIGHT_X);
    event.currentTarget.style.removeProperty(SPOTLIGHT_Y);
  }, [stopTracking]);
  return { onPointerMove, onPointerLeave };
}

// src/components/Card.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var cardVariants = cva([
  "group/card flex flex-col gap-(--card-spacing) overflow-clip rounded-md bg-card py-(--card-spacing) text-sm text-card-foreground border [--card-spacing:var(--ag-panel-padding)]",
  "has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 has-[>[data-slot=alert]:first-child]:pt-0 has-[>[data-slot=alert]:last-child]:pb-0",
  "data-[size=sm]:[--card-spacing:var(--ag-panel-padding-sm)] data-[size=sm]:has-data-[slot=card-footer]:pb-0",
  "*:[img:first-child]:rounded-t-md *:[img:last-child]:rounded-b-md",
  "[&>[data-slot=alert]]:rounded-none [&>[data-slot=alert]]:border-x-0 [&>[data-slot=alert]]:px-(--card-spacing)",
  "[&>[data-slot=alert]:first-child]:border-t-0 [&>[data-slot=alert]:last-child]:mt-auto [&>[data-slot=alert]:last-child]:border-b-0"
].join(" "), {
  variants: {
    variant: {
      default: "border-border",
      hero: "card-spotlight"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function Card2({ density, className, size = "default", variant = "default", ...props }) {
  const spotlight = useCardSpotlight();
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "card",
    "data-scroll": "none",
    "data-size": size,
    ...mergeProps({
      className: cn2(cardVariants({ variant }), className),
      ...variant === "hero" ? spotlight : undefined
    }, props)
  });
}
function isCardAction(child) {
  return isValidElement(child) && child.type === CardAction2;
}
function CardHeader2({ density, wrap = false, className, children, ...props }) {
  const items = wrap ? Children.toArray(children) : [];
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "card-header",
    "data-scroll": "none",
    className: cn2("group/card-header @container/card-header items-start gap-1 rounded-t-md px-(--card-spacing) [.border-b]:pb-(--card-spacing)", wrap ? "flex flex-wrap gap-x-control-gap gap-y-2 *:data-[slot=card-action]:ms-auto" : "grid auto-rows-min has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto]", className),
    ...props,
    children: wrap ? /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsx("div", {
          "data-slot": "card-heading",
          className: "flex min-w-0 flex-[1_1_14rem] flex-col gap-1",
          children: items.filter((item) => !isCardAction(item))
        }),
        items.filter(isCardAction)
      ]
    }) : children
  });
}
function CardTitle2({ density, size = "default", className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "card-title",
    "data-size": size,
    className: cn2("font-heading", size === "lg" ? "text-lg leading-snug font-semibold" : "text-base leading-snug font-medium group-data-[size=sm]/card:text-sm", className),
    ...props
  });
}
function CardDescription2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "card-description",
    className: cn2("text-sm text-muted-foreground", className),
    ...props
  });
}
function CardAction2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "card-action",
    className: cn2("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className),
    ...props
  });
}
function CardContent2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "card-content",
    "data-scroll": "none",
    className: cn2("px-(--card-spacing)", className),
    ...props
  });
}
function CardFooter2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "card-footer",
    "data-scroll": "none",
    className: cn2("mt-auto flex flex-wrap items-center gap-2 rounded-b-md border-t bg-muted/50 p-(--card-spacing)", className),
    ...props
  });
}

export { Card2, CardHeader2, CardTitle2, CardDescription2, CardAction2, CardContent2, CardFooter2 };
