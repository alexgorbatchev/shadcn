import {
  useAnalytics2
} from "./chunk-7ny0vyek.js";
import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-s38pbnez.js";

// src/components/carousel/Carousel.tsx
import { useCallback, useEffect, useEffectEvent, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useDirection } from "@base-ui/react/direction-provider";
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ChevronUpIcon } from "lucide-react";

// src/components/carousel/CarouselContext.ts
import { createContext } from "react";
var CarouselContext = createContext(null);

// src/components/carousel/hooks/useCarousel.ts
import { useContext } from "react";
function useCarousel2() {
  const context = useContext(CarouselContext);
  if (!context)
    throw new Error("useCarousel must be used within Carousel.");
  return context;
}

// src/components/carousel/Carousel.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function revealClippedFocus(api, { target }) {
  if (!(target instanceof Element) || !target.matches(":focus-visible"))
    return true;
  const { axis, slideRegistry } = api.internalEngine();
  const viewport = api.rootNode().getBoundingClientRect();
  const field = target.getBoundingClientRect();
  const visible = axis.scroll === "x" ? field.left >= viewport.left && field.right <= viewport.right : field.top >= viewport.top && field.bottom <= viewport.bottom;
  if (visible)
    return true;
  const slide = api.slideNodes().findIndex((node) => node.contains(target));
  const snap = slideRegistry.findIndex((group) => group.includes(slide));
  if (snap === -1 || snap === api.selectedScrollSnap())
    return true;
  api.emit("slideFocusStart");
  api.scrollTo(snap, true);
  api.emit("slideFocus");
  return false;
}
function Carousel2({
  analytics,
  density,
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  onKeyDown,
  ...props
}) {
  const track = useAnalytics2("Carousel", analytics);
  const reportNavigation = useEffectEvent(() => track({ name: "ui.navigate" }));
  const inheritedDirection = useDirection();
  const direction = opts?.direction ?? inheritedDirection;
  const [carouselRef, api] = useEmblaCarousel({
    ...opts,
    direction,
    axis: orientation === "horizontal" ? "x" : "y",
    watchFocus: opts?.watchFocus ?? revealClippedFocus,
    breakpoints: {
      ...opts?.breakpoints,
      "(prefers-reduced-motion: reduce)": {
        ...opts?.breakpoints?.["(prefers-reduced-motion: reduce)"],
        duration: 0
      }
    }
  }, plugins);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const scrollPrev = useCallback(() => {
    if (api?.canScrollPrev()) {
      api.scrollPrev();
      track({ name: "ui.navigate" });
    }
  }, [api, track]);
  const scrollNext = useCallback(() => {
    if (api?.canScrollNext()) {
      api.scrollNext();
      track({ name: "ui.navigate" });
    }
  }, [api, track]);
  useEffect(() => {
    if (!api)
      return;
    let dragStart;
    const pointerDown = () => {
      dragStart = api.selectedScrollSnap();
    };
    const settle = () => {
      if (dragStart !== undefined && dragStart !== api.selectedScrollSnap())
        reportNavigation();
      dragStart = undefined;
    };
    api.on("pointerDown", pointerDown);
    api.on("settle", settle);
    const update = () => {
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };
    update();
    api.on("reInit", update);
    api.on("select", update);
    return () => {
      api.off("pointerDown", pointerDown);
      api.off("settle", settle);
      api.off("reInit", update);
      api.off("select", update);
    };
  }, [api]);
  useEffect(() => {
    if (api)
      setApi?.(api);
  }, [api, setApi]);
  const handleKeyDown = (event) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.target !== event.currentTarget)
      return;
    const previousKey = orientation === "vertical" ? "ArrowUp" : direction === "rtl" ? "ArrowRight" : "ArrowLeft";
    const nextKey = orientation === "vertical" ? "ArrowDown" : direction === "rtl" ? "ArrowLeft" : "ArrowRight";
    if (event.key === previousKey) {
      event.preventDefault();
      scrollPrev();
    }
    if (event.key === nextKey) {
      event.preventDefault();
      scrollNext();
    }
  };
  return /* @__PURE__ */ jsx(CarouselContext.Provider, {
    value: { carouselRef, api, orientation, direction, scrollPrev, scrollNext, canScrollPrev, canScrollNext },
    children: /* @__PURE__ */ jsx("div", {
      "data-slot": "carousel",
      "data-density": density,
      dir: direction,
      role: "region",
      "aria-roledescription": "carousel",
      tabIndex: 0,
      className: cn2("relative outline-none focus-visible:ring-2 focus-visible:ring-ring", className),
      ...props,
      onKeyDown: handleKeyDown,
      children
    })
  });
}
function CarouselContent2({ className, ...props }) {
  const { carouselRef, orientation } = useCarousel2();
  return /* @__PURE__ */ jsx("div", {
    ref: carouselRef,
    "data-slot": "carousel-content",
    className: "flow-root overflow-clip",
    children: /* @__PURE__ */ jsx("div", {
      className: cn2("flex", orientation === "horizontal" ? "-ms-panel touch-pan-y touch-pinch-zoom" : "-mt-panel flex-col touch-pan-x touch-pinch-zoom", className),
      ...props
    })
  });
}
function CarouselItem2({ className, ...props }) {
  const { orientation } = useCarousel2();
  return /* @__PURE__ */ jsx("div", {
    role: "group",
    "aria-roledescription": "slide",
    "data-slot": "carousel-item",
    className: cn2("min-h-0 min-w-0 shrink-0 grow-0 basis-full", orientation === "horizontal" ? "ps-panel" : "pt-panel", className),
    ...props
  });
}
function CarouselControls2({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-slot": "carousel-controls",
    className: cn2("mt-panel-sm flex items-center justify-center gap-6", className),
    ...props
  });
}
var controlsPlacementClasses = "in-data-[slot=carousel-controls]:relative in-data-[slot=carousel-controls]:inset-auto in-data-[slot=carousel-controls]:m-0 in-data-[slot=carousel-controls]:translate-x-0";
function CarouselPrevious2({
  className,
  variant = "outline",
  size = "icon-sm",
  disabled,
  onClick,
  children,
  hitArea = "large",
  ...props
}) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel2();
  return /* @__PURE__ */ jsx(Button2, {
    "data-slot": "carousel-previous",
    variant,
    size,
    hitArea,
    className: (state) => cn2("absolute touch-manipulation", orientation === "horizontal" ? "inset-y-0 end-full me-3 my-auto" : "bottom-full left-1/2 mb-3 -translate-x-1/2", controlsPlacementClasses, typeof className === "function" ? className(state) : className),
    disabled: disabled || !canScrollPrev,
    onClick: (event) => {
      onClick?.(event);
      if (!event.defaultPrevented)
        scrollPrev();
    },
    ...props,
    children: children ?? /* @__PURE__ */ jsxs(Fragment, {
      children: [
        orientation === "horizontal" ? /* @__PURE__ */ jsx(ChevronLeftIcon, {
          className: "rtl:rotate-180"
        }) : /* @__PURE__ */ jsx(ChevronUpIcon, {}),
        /* @__PURE__ */ jsx("span", {
          className: "sr-only",
          children: "Previous slide"
        })
      ]
    })
  });
}
function CarouselNext2({
  className,
  variant = "outline",
  size = "icon-sm",
  disabled,
  onClick,
  children,
  hitArea = "large",
  ...props
}) {
  const { orientation, scrollNext, canScrollNext } = useCarousel2();
  return /* @__PURE__ */ jsx(Button2, {
    "data-slot": "carousel-next",
    variant,
    size,
    hitArea,
    className: (state) => cn2("absolute touch-manipulation", orientation === "horizontal" ? "inset-y-0 start-full ms-3 my-auto" : "top-full left-1/2 mt-3 -translate-x-1/2", controlsPlacementClasses, typeof className === "function" ? className(state) : className),
    disabled: disabled || !canScrollNext,
    onClick: (event) => {
      onClick?.(event);
      if (!event.defaultPrevented)
        scrollNext();
    },
    ...props,
    children: children ?? /* @__PURE__ */ jsxs(Fragment, {
      children: [
        orientation === "horizontal" ? /* @__PURE__ */ jsx(ChevronRightIcon, {
          className: "rtl:rotate-180"
        }) : /* @__PURE__ */ jsx(ChevronDownIcon, {}),
        /* @__PURE__ */ jsx("span", {
          className: "sr-only",
          children: "Next slide"
        })
      ]
    })
  });
}
export { useCarousel2, Carousel2, CarouselContent2, CarouselItem2, CarouselControls2, CarouselPrevious2, CarouselNext2 };
