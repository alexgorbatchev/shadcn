import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  useElementSize
} from "./chunk-fecmzpgx.js";
import {
  Button2
} from "./chunk-n55bgxnb.js";
import {
  Toggle2
} from "./chunk-3p9kppay.js";

// src/components/image-viewer/ImageViewport.tsx
import { useIsoLayoutEffect } from "@base-ui/utils/useIsoLayoutEffect";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { useStableCallback } from "@base-ui/utils/useStableCallback";
import {
  useEffect,
  useRef,
  useState
} from "react";

// src/components/image-viewer/imageZoom.ts
var MAX_IMAGE_ZOOM2 = 4;
var IMAGE_ZOOM_STEPS2 = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3, 4];
var EPSILON = 0.001;
var TALL_RATIO = 1.25;
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function getImageZoomScales2(natural, viewport) {
  if (natural.width <= 0 || natural.height <= 0)
    return { fit: 1, fitWidth: 1 };
  const fit = Math.max(0, Math.min(1, viewport.width / natural.width, viewport.height / natural.height));
  const fitWidth = Math.max(0, Math.min(MAX_IMAGE_ZOOM2, viewport.width / natural.width));
  return { fit, fitWidth };
}
function getMinimumScale(scales) {
  return Math.min(scales.fit, MAX_IMAGE_ZOOM2);
}
function resolveImageZoomScale2(zoom, scales) {
  if (zoom === "fit")
    return scales.fit;
  if (zoom === "fit-width")
    return scales.fitWidth;
  return clamp(zoom, getMinimumScale(scales), MAX_IMAGE_ZOOM2);
}
function clampImageZoomScale(scale, scales) {
  return clamp(scale, getMinimumScale(scales), MAX_IMAGE_ZOOM2);
}
function getNextImageZoom2(scale) {
  return IMAGE_ZOOM_STEPS2.find((step) => step > scale + EPSILON) ?? MAX_IMAGE_ZOOM2;
}
function getPreviousImageZoom2(scale, scales) {
  const previous = IMAGE_ZOOM_STEPS2.findLast((step) => step < scale - EPSILON);
  return previous === undefined || previous <= scales.fit + EPSILON ? "fit" : previous;
}
function getOpeningImageZoom2(natural, viewport, minimumWidth = 0) {
  const scales = getImageZoomScales2(natural, viewport);
  const isTall = natural.height > viewport.height && scales.fitWidth > scales.fit * TALL_RATIO;
  const zoom = isTall ? "fit-width" : "fit";
  const scale = resolveImageZoomScale2(zoom, scales);
  if (natural.width <= 0 || natural.width * scale >= minimumWidth - EPSILON)
    return zoom;
  return clamp(minimumWidth / natural.width, scale, MAX_IMAGE_ZOOM2);
}
function formatImageZoom2(scale) {
  return `${Math.round(scale * 100)}%`;
}

// src/components/image-viewer/getImageStageSize.ts
function getImageStageSize(natural, viewport, zoom) {
  const width = Math.max(0, natural.width);
  const height = Math.max(0, natural.height);
  const scale = resolveImageZoomScale2(zoom, getImageZoomScales2({ width, height }, viewport));
  return { width: width * scale, height: height * scale, scale };
}

// src/components/image-viewer/ImageViewport.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var SCROLL_EDGES = ["left", "right", "top", "bottom"];
var NO_SCROLL_HINTS = { left: false, right: false, top: false, bottom: false };
var SCROLL_HINT_CLASSES = {
  left: "inset-y-0 left-0 w-1 bg-linear-to-r",
  right: "inset-y-0 right-0 w-1 bg-linear-to-l",
  top: "inset-x-0 top-0 h-1 bg-linear-to-b",
  bottom: "inset-x-0 bottom-0 h-1 bg-linear-to-t"
};
var PAN_THRESHOLD = 4;
var KEY_PAN_FRACTION = 0.1;
var KEY_PAN_MINIMUM = 40;
var STAGE_KEYS = "+ = - 0 1 ArrowUp ArrowDown ArrowLeft ArrowRight";
function clampUnit(value) {
  return Math.min(1, Math.max(0, value));
}
function getDistance(points) {
  const [first, second] = points;
  if (!first || !second)
    return 0;
  return Math.hypot(second.clientX - first.clientX, second.clientY - first.clientY);
}
function getMidpoint(points) {
  const [first, second] = points;
  if (!first || !second)
    return first ?? { clientX: 0, clientY: 0 };
  return { clientX: (first.clientX + second.clientX) / 2, clientY: (first.clientY + second.clientY) / 2 };
}
function getWheelPixels(event) {
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE)
    return event.deltaY * 16;
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE)
    return event.deltaY * 400;
  return event.deltaY;
}
function ImageViewport({
  label,
  zoom,
  naturalSize,
  center,
  children,
  fallback,
  viewportRef,
  onViewportScroll,
  onZoomChange,
  onStageKeyDown,
  stageKeyShortcuts,
  allowVerticalScroll = false
}) {
  const elementRef = useRef(null);
  const stageRef = useRef(null);
  const ref = useMergedRefs(elementRef, viewportRef);
  const viewportSize = useElementSize(elementRef);
  const [scrollHints, setScrollHints] = useState(NO_SCROLL_HINTS);
  const pointers = useRef(new Map);
  const gesture = useRef(null);
  const suppressClick = useRef(false);
  const scales = naturalSize && viewportSize ? getImageZoomScales2(naturalSize, viewportSize) : undefined;
  const stage = naturalSize && viewportSize ? getImageStageSize(naturalSize, viewportSize, zoom) : undefined;
  const stageWidth = stage?.width ?? 0;
  const stageHeight = stage?.height ?? 0;
  const canPanX = viewportSize !== undefined && stageWidth > viewportSize.width + 0.5;
  const canPanY = viewportSize !== undefined && stageHeight > viewportSize.height + 0.5;
  const updateScrollHints = useStableCallback((viewport) => {
    const next = zoom === "fit" ? NO_SCROLL_HINTS : {
      left: viewport.scrollLeft > 1,
      right: viewport.scrollLeft + viewport.clientWidth < viewport.scrollWidth - 1,
      top: viewport.scrollTop > 1,
      bottom: viewport.scrollTop + viewport.clientHeight < viewport.scrollHeight - 1
    };
    setScrollHints((current) => current.left === next.left && current.right === next.right && current.top === next.top && current.bottom === next.bottom ? current : next);
  });
  useIsoLayoutEffect(() => {
    const viewport = elementRef.current;
    if (!viewport || stageWidth === 0 || stageHeight === 0)
      return;
    if (zoom === "fit") {
      center.current = { x: 0.5, y: 0.5 };
      updateScrollHints(viewport);
      return;
    }
    viewport.scrollLeft = center.current.x * stageWidth - viewport.clientWidth / 2;
    viewport.scrollTop = center.current.y * stageHeight - viewport.clientHeight / 2;
    updateScrollHints(viewport);
  }, [center, stageHeight, stageWidth, updateScrollHints, zoom]);
  const changeZoom = useStableCallback((next, anchor) => {
    const viewport = elementRef.current;
    const stageElement = stageRef.current;
    if (!onZoomChange || !viewport || !stageElement || !naturalSize || !viewportSize)
      return;
    const nextStage = getImageStageSize(naturalSize, viewportSize, next);
    if (nextStage.width > 0 && nextStage.height > 0) {
      const frame = viewport.getBoundingClientRect();
      const box = stageElement.getBoundingClientRect();
      const middle = {
        clientX: frame.left + viewport.clientLeft + viewport.clientWidth / 2,
        clientY: frame.top + viewport.clientTop + viewport.clientHeight / 2
      };
      const point = anchor ?? middle;
      const x = box.width > 0 ? (point.clientX - box.left) / box.width : 0.5;
      const y = box.height > 0 ? (point.clientY - box.top) / box.height : 0.5;
      center.current = {
        x: clampUnit(x - (point.clientX - middle.clientX) / nextStage.width),
        y: clampUnit(y - (point.clientY - middle.clientY) / nextStage.height)
      };
    }
    onZoomChange(next);
  });
  const handleWheel = useStableCallback((event) => {
    if (!(event.ctrlKey || event.metaKey) || !onZoomChange || !stage || !scales)
      return;
    event.preventDefault();
    const next = clampImageZoomScale(stage.scale * Math.exp(-getWheelPixels(event) * 0.01), scales);
    if (Math.abs(next - stage.scale) > 0.0005)
      changeZoom(next, event);
  });
  useEffect(() => {
    const viewport = elementRef.current;
    if (!viewport)
      return;
    const listener = (event) => handleWheel(event);
    viewport.addEventListener("wheel", listener, { passive: false });
    return () => viewport.removeEventListener("wheel", listener);
  }, [handleWheel]);
  function handleScroll(event) {
    const viewport = event.currentTarget;
    if (zoom !== "fit" && stageWidth > 0 && stageHeight > 0) {
      center.current = {
        x: stageWidth > viewport.clientWidth ? (viewport.scrollLeft + viewport.clientWidth / 2) / stageWidth : 0.5,
        y: stageHeight > viewport.clientHeight ? (viewport.scrollTop + viewport.clientHeight / 2) / stageHeight : 0.5
      };
    }
    updateScrollHints(viewport);
    onViewportScroll?.(viewport);
  }
  function handleKeyDown(event) {
    if (event.target !== event.currentTarget)
      return;
    onStageKeyDown?.(event);
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || !stage || !scales)
      return;
    const viewport = event.currentTarget;
    const panX = Math.max(KEY_PAN_MINIMUM, viewport.clientWidth * KEY_PAN_FRACTION);
    const panY = Math.max(KEY_PAN_MINIMUM, viewport.clientHeight * KEY_PAN_FRACTION);
    switch (event.key) {
      case "+":
      case "=":
        if (!onZoomChange)
          return;
        changeZoom(getNextImageZoom2(stage.scale));
        break;
      case "-":
      case "_":
        if (!onZoomChange)
          return;
        changeZoom(getPreviousImageZoom2(stage.scale, scales));
        break;
      case "0":
        if (!onZoomChange)
          return;
        changeZoom("fit");
        break;
      case "1":
        if (!onZoomChange)
          return;
        changeZoom(1);
        break;
      case "ArrowLeft":
      case "ArrowRight":
        if (!canPanX)
          return;
        viewport.scrollBy({ left: event.key === "ArrowLeft" ? -panX : panX, behavior: "instant" });
        break;
      case "ArrowUp":
      case "ArrowDown":
        if (!canPanY)
          return;
        viewport.scrollBy({ top: event.key === "ArrowUp" ? -panY : panY, behavior: "instant" });
        break;
      default:
        return;
    }
    event.preventDefault();
  }
  function handlePointerDown(event) {
    if (event.pointerType === "mouse" && event.button !== 0)
      return;
    pointers.current.set(event.pointerId, { clientX: event.clientX, clientY: event.clientY });
    const points = [...pointers.current.values()];
    if (points.length === 2 && event.pointerType === "touch" && onZoomChange && stage) {
      gesture.current = { kind: "pinch", distance: getDistance(points), scale: stage.scale };
      return;
    }
    if (points.length !== 1 || event.defaultPrevented)
      return;
    const viewport = event.currentTarget;
    gesture.current = {
      kind: "pan",
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      left: viewport.scrollLeft,
      top: viewport.scrollTop,
      moved: false
    };
  }
  function handlePointerMove(event) {
    if (!pointers.current.has(event.pointerId))
      return;
    pointers.current.set(event.pointerId, { clientX: event.clientX, clientY: event.clientY });
    const current = gesture.current;
    if (!current)
      return;
    if (current.kind === "pinch") {
      const points = [...pointers.current.values()];
      const distance = getDistance(points);
      if (!scales || current.distance <= 0 || distance <= 0)
        return;
      const next = clampImageZoomScale(current.scale * distance / current.distance, scales);
      changeZoom(next, getMidpoint(points));
      return;
    }
    if (current.pointerId !== event.pointerId)
      return;
    const dx = event.clientX - current.startX;
    const dy = event.clientY - current.startY;
    const viewport = event.currentTarget;
    if (!current.moved) {
      if (Math.abs(dx) < PAN_THRESHOLD && Math.abs(dy) < PAN_THRESHOLD)
        return;
      current.moved = true;
      suppressClick.current = true;
      viewport.setPointerCapture(event.pointerId);
      viewport.dataset.panning = "";
    }
    viewport.scrollLeft = current.left - dx;
    viewport.scrollTop = current.top - dy;
  }
  function handlePointerEnd(event) {
    pointers.current.delete(event.pointerId);
    const current = gesture.current;
    if (current?.kind === "pinch" && pointers.current.size < 2)
      gesture.current = null;
    if (current?.kind === "pan" && current.pointerId === event.pointerId)
      gesture.current = null;
    delete event.currentTarget.dataset.panning;
  }
  function handleClickCapture(event) {
    if (!suppressClick.current)
      return;
    suppressClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  }
  return /* @__PURE__ */ jsxs("div", {
    "data-slot": "image-viewport-frame",
    "data-scroll": "none",
    className: "relative flex min-h-0 min-w-0 flex-1",
    children: [
      /* @__PURE__ */ jsx("div", {
        ref,
        role: "region",
        "aria-label": stage ? `${label}, ${formatImageZoom2(stage.scale)}` : label,
        "aria-keyshortcuts": onZoomChange ? [STAGE_KEYS, stageKeyShortcuts].filter(Boolean).join(" ") : stageKeyShortcuts,
        tabIndex: 0,
        "data-slot": "image-viewport",
        "data-zoom": zoom,
        "data-scale": stage?.scale,
        "data-pannable": canPanX || canPanY ? "" : undefined,
        onScroll: handleScroll,
        onKeyDown: handleKeyDown,
        onPointerDown: handlePointerDown,
        onPointerMove: handlePointerMove,
        onPointerUp: handlePointerEnd,
        onPointerCancel: handlePointerEnd,
        onClickCapture: handleClickCapture,
        className: cn2("peer relative z-0 flex min-h-0 min-w-0 flex-1 overscroll-contain outline-none select-none data-pannable:cursor-grab data-panning:cursor-grabbing forced-colors:-outline-offset-2!", allowVerticalScroll && zoom === "fit" ? "touch-pan-y" : "touch-none", zoom === "fit" ? "overflow-hidden" : "overflow-auto"),
        children: fallback ?? /* @__PURE__ */ jsx("div", {
          ref: stageRef,
          "data-slot": "image-stage",
          className: "relative m-auto shrink-0",
          style: { width: stageWidth, height: stageHeight },
          children
        })
      }),
      SCROLL_EDGES.filter((edge) => scrollHints[edge]).map((edge) => /* @__PURE__ */ jsx("div", {
        "data-slot": "image-viewport-scroll-hint",
        "data-edge": edge,
        "aria-hidden": "true",
        className: cn2("pointer-events-none absolute from-input/80 to-transparent", SCROLL_HINT_CLASSES[edge])
      }, edge)),
      /* @__PURE__ */ jsx("div", {
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-0 z-10 hidden peer-focus-visible:block shadow-[inset_0_0_0_2px_var(--background)] outline-1 -outline-offset-1 outline-muted-foreground forced-colors:outline-[Highlight]"
      })
    ]
  });
}

// src/components/image-viewer/ImageZoomControl.tsx
import { MinusIcon, MoveHorizontalIcon, PlusIcon, ScanIcon } from "lucide-react";

// src/components/image-viewer/phoneControlClasses.ts
var phoneControlClasses = cn2("in-data-[density=touch]:max-sm:[--ag-control-gap:6px] in-data-[density=touch]:max-sm:[--ag-control-x:10px]", "in-data-[density=touch]:max-[22.5rem]:[--ag-control-gap:4px]", "max-[21rem]:[&_[data-icon]]:hidden in-data-[density=touch]:max-[23.25rem]:[&_[data-icon]]:hidden");

// src/components/image-viewer/ImageZoomControl.tsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function ImageZoomControl2({
  zoom,
  scale,
  scales,
  onZoomChange,
  label = "Zoom",
  density
}) {
  const isMeasured = scale !== undefined && scales !== undefined;
  return /* @__PURE__ */ jsxs2("div", {
    role: "group",
    "aria-label": label,
    "data-slot": "image-zoom-control",
    "data-density": density,
    className: cn2("flex max-w-full shrink-0 flex-wrap items-center gap-control-gap", phoneControlClasses),
    children: [
      /* @__PURE__ */ jsxs2("div", {
        className: "flex shrink-0 items-center gap-control-gap",
        children: [
          /* @__PURE__ */ jsxs2(Toggle2, {
            variant: "outline",
            size: "sm",
            density,
            pressed: zoom === "fit",
            onPressedChange: () => onZoomChange("fit"),
            children: [
              /* @__PURE__ */ jsx2(ScanIcon, {
                "data-icon": "inline-start"
              }),
              "Fit"
            ]
          }),
          /* @__PURE__ */ jsxs2(Toggle2, {
            variant: "outline",
            size: "sm",
            density,
            pressed: zoom === "fit-width",
            onPressedChange: () => onZoomChange("fit-width"),
            children: [
              /* @__PURE__ */ jsx2(MoveHorizontalIcon, {
                "data-icon": "inline-start"
              }),
              "Fit width"
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsxs2("div", {
        className: "flex shrink-0 items-center gap-control-gap",
        children: [
          /* @__PURE__ */ jsx2(Button2, {
            variant: "outline",
            size: "icon-sm",
            density,
            focusableWhenDisabled: true,
            "aria-label": "Zoom out",
            disabled: !isMeasured || zoom === "fit" || scale <= scales.fit + 0.001,
            onClick: () => {
              if (isMeasured)
                onZoomChange(getPreviousImageZoom2(scale, scales));
            },
            children: /* @__PURE__ */ jsx2(MinusIcon, {})
          }),
          /* @__PURE__ */ jsx2("output", {
            "aria-label": "Zoom level",
            "data-slot": "image-zoom-level",
            className: "min-w-12 text-center max-[22.5rem]:min-w-10 text-sm tabular-nums",
            children: isMeasured ? formatImageZoom2(scale) : "–"
          }),
          /* @__PURE__ */ jsx2(Button2, {
            variant: "outline",
            size: "icon-sm",
            density,
            focusableWhenDisabled: true,
            "aria-label": "Zoom in",
            disabled: !isMeasured || scale >= MAX_IMAGE_ZOOM2 - 0.001,
            onClick: () => {
              if (isMeasured)
                onZoomChange(getNextImageZoom2(scale));
            },
            children: /* @__PURE__ */ jsx2(PlusIcon, {})
          })
        ]
      })
    ]
  });
}

export { MAX_IMAGE_ZOOM2, IMAGE_ZOOM_STEPS2, getImageZoomScales2, resolveImageZoomScale2, getNextImageZoom2, getPreviousImageZoom2, getOpeningImageZoom2, formatImageZoom2, ImageViewport, phoneControlClasses, ImageZoomControl2 };
