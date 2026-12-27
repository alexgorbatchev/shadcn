import {
  cn2
} from "../../chunk-sz57pn6b.js";
import {
  useElementSize
} from "../../chunk-fecmzpgx.js";
import"../../chunk-r4m2rwnx.js";
import"../../chunk-sngtcwn2.js";
import"../../chunk-311evavt.js";
import"../../chunk-e6hk39ev.js";
import"../../chunk-y27kesza.js";
import"../../chunk-jpvw9xqy.js";
import {
  Button2
} from "../../chunk-4qx0c2jr.js";
import {
  Toggle2,
  ToggleGroup2,
  ToggleGroupItem2
} from "../../chunk-z75yahsk.js";
import {
  ThemeContext
} from "../../chunk-4hak4t09.js";
import {
  Label2
} from "../../chunk-p5gzdj91.js";
import {
  Separator2
} from "../../chunk-ee38q7yp.js";
import {
  Field2,
  FieldLabel2
} from "../../chunk-f2wj7h83.js";
import {
  NumberField2,
  NumberFieldGroup2,
  NumberFieldInput2
} from "../../chunk-zzadd6wt.js";
import {
  FramedImage2
} from "../../chunk-4hmzc25a.js";
import {
  Badge2
} from "../../chunk-s5jswxf8.js";
import {
  Dialog2,
  DialogContent2,
  DialogHeader2,
  DialogTitle2,
  DialogDescription2
} from "../../chunk-rd4en0tx.js";
import {
  Switch2
} from "../../chunk-r5g909cr.js";
import"../../chunk-7rgee5rs.js";

// src/components/image-viewer/ImageViewer.tsx
import { useControlled } from "@base-ui/utils/useControlled";
import { useIsoLayoutEffect as useIsoLayoutEffect2 } from "@base-ui/utils/useIsoLayoutEffect";
import { useMergedRefs as useMergedRefs2 } from "@base-ui/utils/useMergedRefs";
import {
  useRef as useRef2,
  useState as useState3
} from "react";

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
var MAX_IMAGE_ZOOM = 4;
var IMAGE_ZOOM_STEPS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3, 4];
var EPSILON = 0.001;
var TALL_RATIO = 1.25;
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function getImageZoomScales(natural, viewport) {
  if (natural.width <= 0 || natural.height <= 0)
    return { fit: 1, fitWidth: 1 };
  const fit = Math.max(0, Math.min(1, viewport.width / natural.width, viewport.height / natural.height));
  const fitWidth = Math.max(0, Math.min(MAX_IMAGE_ZOOM, viewport.width / natural.width));
  return { fit, fitWidth };
}
function getMinimumScale(scales) {
  return Math.min(scales.fit, MAX_IMAGE_ZOOM);
}
function resolveImageZoomScale(zoom, scales) {
  if (zoom === "fit")
    return scales.fit;
  if (zoom === "fit-width")
    return scales.fitWidth;
  return clamp(zoom, getMinimumScale(scales), MAX_IMAGE_ZOOM);
}
function clampImageZoomScale(scale, scales) {
  return clamp(scale, getMinimumScale(scales), MAX_IMAGE_ZOOM);
}
function getNextImageZoom(scale) {
  return IMAGE_ZOOM_STEPS.find((step) => step > scale + EPSILON) ?? MAX_IMAGE_ZOOM;
}
function getPreviousImageZoom(scale, scales) {
  const previous = IMAGE_ZOOM_STEPS.findLast((step) => step < scale - EPSILON);
  return previous === undefined || previous <= scales.fit + EPSILON ? "fit" : previous;
}
function getOpeningImageZoom(natural, viewport, minimumWidth = 0) {
  const scales = getImageZoomScales(natural, viewport);
  const isTall = natural.height > viewport.height && scales.fitWidth > scales.fit * TALL_RATIO;
  const zoom = isTall ? "fit-width" : "fit";
  const scale = resolveImageZoomScale(zoom, scales);
  if (natural.width <= 0 || natural.width * scale >= minimumWidth - EPSILON)
    return zoom;
  return clamp(minimumWidth / natural.width, scale, MAX_IMAGE_ZOOM);
}
function formatImageZoom(scale) {
  return `${Math.round(scale * 100)}%`;
}

// src/components/image-viewer/getImageStageSize.ts
function getImageStageSize(natural, viewport, zoom) {
  const width = Math.max(0, natural.width);
  const height = Math.max(0, natural.height);
  const scale = resolveImageZoomScale(zoom, getImageZoomScales({ width, height }, viewport));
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
  const scales = naturalSize && viewportSize ? getImageZoomScales(naturalSize, viewportSize) : undefined;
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
        changeZoom(getNextImageZoom(stage.scale));
        break;
      case "-":
      case "_":
        if (!onZoomChange)
          return;
        changeZoom(getPreviousImageZoom(stage.scale, scales));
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
        "aria-label": stage ? `${label}, ${formatImageZoom(stage.scale)}` : label,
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
function ImageZoomControl({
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
                onZoomChange(getPreviousImageZoom(scale, scales));
            },
            children: /* @__PURE__ */ jsx2(MinusIcon, {})
          }),
          /* @__PURE__ */ jsx2("output", {
            "aria-label": "Zoom level",
            "data-slot": "image-zoom-level",
            className: "min-w-12 text-center max-[22.5rem]:min-w-10 text-sm tabular-nums",
            children: isMeasured ? formatImageZoom(scale) : "–"
          }),
          /* @__PURE__ */ jsx2(Button2, {
            variant: "outline",
            size: "icon-sm",
            density,
            focusableWhenDisabled: true,
            "aria-label": "Zoom in",
            disabled: !isMeasured || scale >= MAX_IMAGE_ZOOM - 0.001,
            onClick: () => {
              if (isMeasured)
                onZoomChange(getNextImageZoom(scale));
            },
            children: /* @__PURE__ */ jsx2(PlusIcon, {})
          })
        ]
      })
    ]
  });
}

// src/components/image-viewer/hooks/useImageLoad.ts
import { useState as useState2 } from "react";
function useImageLoad(src) {
  const [state, setState] = useState2({ src, status: "loading" });
  const handlers = {
    onLoad: (event) => {
      const image = event.currentTarget;
      setState({ src, status: "loaded", size: { width: image.naturalWidth, height: image.naturalHeight } });
    },
    onError: () => setState({ src, status: "error" })
  };
  return [state.src === src ? state : { status: "loading" }, handlers];
}

// src/components/image-viewer/ImageViewer.tsx
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
function ImageViewer({
  src,
  alt,
  crossOrigin,
  zoom: zoomProp,
  defaultZoom,
  onZoomChange,
  openingWidth,
  showZoomControl = false,
  toolbar,
  overlay,
  imageRef,
  overlayRef,
  stageRef,
  label,
  onStageKeyDown,
  stageKeyShortcuts,
  onLoad,
  onError,
  density
}) {
  const [zoom, setZoomState] = useControlled({
    controlled: zoomProp,
    default: defaultZoom,
    name: "ImageViewer",
    state: "zoom"
  });
  const center = useRef2({ x: 0.5, y: 0.5 });
  const viewportRef = useRef2(null);
  const mergedStageRef = useMergedRefs2(viewportRef, stageRef);
  const viewportSize = useElementSize(viewportRef);
  const [image, imageHandlers] = useImageLoad(src);
  const [openingZoom, setOpeningZoom] = useState3();
  const naturalSize = image.size;
  const scales = naturalSize && viewportSize ? getImageZoomScales(naturalSize, viewportSize) : undefined;
  useIsoLayoutEffect2(() => {
    if (zoom !== undefined || openingZoom !== undefined || !naturalSize || !viewportSize)
      return;
    const opening = getOpeningImageZoom(naturalSize, viewportSize, openingWidth);
    const stageHeight = naturalSize.height * resolveImageZoomScale(opening, getImageZoomScales(naturalSize, viewportSize));
    if (stageHeight > viewportSize.height)
      center.current = { x: 0.5, y: viewportSize.height / 2 / stageHeight };
    setOpeningZoom(opening);
  }, [naturalSize, openingWidth, openingZoom, viewportSize, zoom]);
  const shownZoom = zoom ?? openingZoom ?? "fit";
  const scale = scales ? resolveImageZoomScale(shownZoom, scales) : undefined;
  function setZoom(next) {
    setZoomState(next);
    setOpeningZoom(next);
    onZoomChange?.(next);
  }
  return /* @__PURE__ */ jsxs3("div", {
    "data-slot": "image-viewer",
    "data-scroll": "none",
    "data-density": density,
    "data-zoom": shownZoom,
    "data-status": image.status,
    className: "flex size-full min-h-0 min-w-0 flex-1 flex-col gap-2",
    children: [
      (showZoomControl || toolbar !== undefined) && /* @__PURE__ */ jsxs3("div", {
        "data-slot": "image-viewer-toolbar",
        className: "flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2 *:shrink-0",
        children: [
          showZoomControl && /* @__PURE__ */ jsx3(ImageZoomControl, {
            zoom: shownZoom,
            scale,
            scales,
            onZoomChange: setZoom,
            density
          }),
          toolbar
        ]
      }),
      /* @__PURE__ */ jsxs3(ImageViewport, {
        label: label ?? alt,
        zoom: shownZoom,
        naturalSize,
        center,
        viewportRef: mergedStageRef,
        onZoomChange: setZoom,
        onStageKeyDown,
        stageKeyShortcuts,
        fallback: image.status === "error" ? /* @__PURE__ */ jsx3("p", {
          "data-slot": "image-viewer-error",
          className: "m-auto p-panel text-center text-sm text-muted-foreground",
          children: "Image could not be loaded."
        }) : undefined,
        children: [
          /* @__PURE__ */ jsx3("img", {
            ref: imageRef,
            src,
            alt,
            crossOrigin,
            draggable: false,
            "data-slot": "image-viewer-image",
            className: "block size-full outline-1 -outline-offset-1 outline-media-edge select-none",
            onLoad: (event) => {
              imageHandlers.onLoad(event);
              onLoad?.(event);
            },
            onError: (event) => {
              imageHandlers.onError();
              onError?.(event);
            }
          }),
          overlay !== undefined && /* @__PURE__ */ jsx3("div", {
            ref: overlayRef,
            "data-slot": "image-viewer-overlay",
            className: "absolute inset-0",
            children: overlay
          })
        ]
      })
    ]
  });
}
// src/components/image-viewer/DiagramSurface.tsx
import { useIsoLayoutEffect as useIsoLayoutEffect3 } from "@base-ui/utils/useIsoLayoutEffect";
import { useId, useRef as useRef3 } from "react";

// src/components/image-viewer/prepareDiagramSvg.ts
function parseLength(value) {
  if (!value)
    return;
  const trimmed = value.trim();
  if (trimmed.endsWith("%"))
    return;
  const parsed = Number.parseFloat(trimmed);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}
function parseViewBox(value) {
  if (!value)
    return;
  const parts = value.trim().split(/[\s,]+/).map(Number);
  if (parts.length !== 4)
    return;
  const width = parts[2];
  const height = parts[3];
  if (width === undefined || height === undefined || !Number.isFinite(width) || !Number.isFinite(height)) {
    return;
  }
  return width > 0 && height > 0 ? { width, height } : undefined;
}
function getDiagramSvgSize(svg) {
  if (typeof DOMParser === "undefined")
    return;
  const parsed = new DOMParser().parseFromString(svg, "image/svg+xml");
  const root = parsed.documentElement;
  if (root.localName !== "svg")
    return;
  const fromViewBox = parseViewBox(root.getAttribute("viewBox"));
  if (fromViewBox)
    return fromViewBox;
  const width = parseLength(root.getAttribute("width"));
  const height = parseLength(root.getAttribute("height"));
  return width && height ? { width, height } : undefined;
}
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function stripImportRules(root, ownerDocument) {
  const detached = ownerDocument.implementation.createHTMLDocument();
  for (const source of root.querySelectorAll("style")) {
    const style = detached.createElement("style");
    style.textContent = source.textContent;
    detached.head.append(style);
    const sheet = style.sheet;
    if (sheet) {
      for (let index = sheet.cssRules.length - 1;index >= 0; index--) {
        const rule = sheet.cssRules[index];
        if (rule && rule.cssText.trimStart().startsWith("@import"))
          sheet.deleteRule(index);
      }
      source.textContent = Array.from(sheet.cssRules, (rule) => rule.cssText).join(`
`);
    } else {
      source.textContent = (source.textContent ?? "").replace(/@import\s+[^;]+;/gi, "");
    }
    style.remove();
  }
}
function prefixSvgIds(root, prefix) {
  const idMap = new Map;
  const elements = [root, ...Array.from(root.querySelectorAll("[id]"))];
  for (const element of elements) {
    const oldId = element.getAttribute("id");
    if (!oldId || idMap.has(oldId))
      continue;
    const nextId = `${prefix}-${oldId}`;
    idMap.set(oldId, nextId);
    element.setAttribute("id", nextId);
  }
  if (idMap.size === 0)
    return;
  const sortedIds = [...idMap.keys()].sort((a, b) => b.length - a.length);
  const selectorPattern = new RegExp(`#(${sortedIds.map(escapeRegExp).join("|")})(?![A-Za-z0-9_-])`, "g");
  const urlPattern = new RegExp(`url\\(\\s*["']?#(${sortedIds.map(escapeRegExp).join("|")})["']?\\s*\\)`, "g");
  for (const style of root.querySelectorAll("style")) {
    if (!style.textContent)
      continue;
    style.textContent = style.textContent.replace(urlPattern, (_match, id) => `url(#${idMap.get(id) ?? id})`).replace(selectorPattern, (_match, id) => `#${idMap.get(id) ?? id}`);
  }
  for (const element of [root, ...Array.from(root.querySelectorAll("*"))]) {
    for (const attr of Array.from(element.attributes)) {
      if (attr.name === "id")
        continue;
      if (attr.name === "href" || attr.name === "xlink:href") {
        if (attr.value.startsWith("#")) {
          const target = attr.value.slice(1);
          const mapped = idMap.get(target);
          if (mapped)
            element.setAttribute(attr.name, `#${mapped}`);
        }
        continue;
      }
      if (attr.name === "aria-labelledby" || attr.name === "aria-describedby") {
        const replaced = attr.value.split(/\s+/).map((token) => idMap.get(token) ?? token).join(" ");
        if (replaced !== attr.value)
          element.setAttribute(attr.name, replaced);
        continue;
      }
      if (attr.value.includes("url(")) {
        const replaced = attr.value.replace(urlPattern, (_match, id) => `url(#${idMap.get(id) ?? id})`);
        if (replaced !== attr.value)
          element.setAttribute(attr.name, replaced);
      }
    }
  }
}
function prepareDiagramSvg(svg, ownerDocument, options) {
  const parsed = new DOMParser().parseFromString(svg, "image/svg+xml");
  const root = parsed.documentElement;
  if (root.localName !== "svg")
    throw new Error("Diagram returned an invalid SVG document.");
  stripImportRules(root, ownerDocument);
  prefixSvgIds(root, options.idPrefix);
  const imported = ownerDocument.importNode(root, true);
  if (!(imported instanceof SVGSVGElement))
    throw new Error("Diagram SVG could not be imported.");
  imported.setAttribute("role", "img");
  imported.removeAttribute("aria-roledescription");
  if (options.labelledBy) {
    imported.setAttribute("aria-labelledby", options.labelledBy);
    imported.removeAttribute("aria-label");
  } else if (options.label) {
    imported.setAttribute("aria-label", options.label);
    imported.removeAttribute("aria-labelledby");
  }
  if (options.describedBy)
    imported.setAttribute("aria-describedby", options.describedBy);
  else
    imported.removeAttribute("aria-describedby");
  const size = parseViewBox(imported.getAttribute("viewBox")) ?? {
    width: parseLength(imported.getAttribute("width")) ?? 0,
    height: parseLength(imported.getAttribute("height")) ?? 0
  };
  if (!imported.getAttribute("viewBox") && size.width > 0 && size.height > 0) {
    imported.setAttribute("viewBox", `0 0 ${size.width} ${size.height}`);
  }
  imported.style.display = "block";
  if (options.fit === "fill") {
    imported.setAttribute("width", "100%");
    imported.setAttribute("height", "100%");
    imported.style.maxWidth = "none";
    imported.style.width = "100%";
    imported.style.height = "100%";
  } else {
    imported.removeAttribute("height");
    if (size.width > 0) {
      imported.setAttribute("width", String(size.width));
      imported.style.width = "100%";
      imported.style.maxWidth = `${size.width}px`;
    } else {
      imported.style.maxWidth = "100%";
    }
    imported.style.height = "auto";
    imported.style.marginInline = "auto";
  }
  return imported;
}

// src/components/image-viewer/DiagramSurface.tsx
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
function assignRef(ref, value) {
  if (!ref)
    return;
  if (typeof ref === "function")
    ref(value);
  else
    ref.current = value;
}
function DiagramSurface({
  svg,
  label,
  labelledBy,
  describedBy,
  description,
  fit = "inline",
  svgRef
}) {
  const hostRef = useRef3(null);
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const descriptionId = `diagram-desc-${rawId}`;
  const effectiveDescribedBy = describedBy ?? (description?.trim() ? descriptionId : undefined);
  useIsoLayoutEffect3(() => {
    const host = hostRef.current;
    if (!host)
      return;
    const element = prepareDiagramSvg(svg, host.ownerDocument, {
      idPrefix: `diagram-${rawId}`,
      label,
      labelledBy,
      describedBy: effectiveDescribedBy,
      fit
    });
    host.replaceChildren(element);
    assignRef(svgRef, element);
    return () => {
      assignRef(svgRef, null);
      host.replaceChildren();
    };
  }, [svg, rawId, label, labelledBy, effectiveDescribedBy, fit, svgRef]);
  return /* @__PURE__ */ jsxs4("div", {
    "data-slot": "diagram-surface",
    "data-fit": fit,
    className: cn2("bg-card text-card-foreground", fit === "fill" ? "size-full" : "overflow-x-auto p-panel-sm"),
    children: [
      /* @__PURE__ */ jsx4("div", {
        ref: hostRef,
        className: fit === "fill" ? "size-full" : undefined
      }),
      !describedBy && description?.trim() ? /* @__PURE__ */ jsx4("span", {
        id: descriptionId,
        className: "sr-only",
        children: description.trim()
      }) : null
    ]
  });
}
// src/components/image-viewer/DiagramViewer.tsx
import { useControlled as useControlled2 } from "@base-ui/utils/useControlled";
import { useIsoLayoutEffect as useIsoLayoutEffect4 } from "@base-ui/utils/useIsoLayoutEffect";
import { useMergedRefs as useMergedRefs3 } from "@base-ui/utils/useMergedRefs";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import {
  useCallback,
  useMemo,
  useRef as useRef4,
  useState as useState4
} from "react";
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
function DiagramViewer({
  svg,
  label,
  description,
  naturalSize: naturalSizeProp,
  zoom: zoomProp,
  defaultZoom,
  onZoomChange,
  openingWidth,
  showZoomControl = false,
  toolbar,
  stageRef,
  onStageKeyDown,
  stageKeyShortcuts,
  density
}) {
  const [zoom, setZoomState] = useControlled2({
    controlled: zoomProp,
    default: defaultZoom,
    name: "DiagramViewer",
    state: "zoom"
  });
  const center = useRef4({ x: 0.5, y: 0.5 });
  const viewportRef = useRef4(null);
  const toolbarContainerRef = useRef4(null);
  const toolbarRef = useRef4(null);
  const mergedStageRef = useMergedRefs3(viewportRef, stageRef);
  const viewportSize = useElementSize(viewportRef);
  const parsedSize = useMemo(() => getDiagramSvgSize(svg), [svg]);
  const naturalSize = naturalSizeProp ?? parsedSize;
  const [openingZoom, setOpeningZoom] = useState4();
  const [toolbarOverflow, setToolbarOverflow] = useState4({ left: false, right: false });
  const scales = naturalSize && viewportSize ? getImageZoomScales(naturalSize, viewportSize) : undefined;
  const hasToolbar = showZoomControl || toolbar !== undefined;
  const updateToolbarOverflow = useCallback(() => {
    const el = toolbarRef.current;
    const outer = toolbarContainerRef.current;
    if (!el) {
      setToolbarOverflow((current) => current.left || current.right ? { left: false, right: false } : current);
      return;
    }
    const availableWidth = outer?.clientWidth ?? el.clientWidth;
    const hasOverflow = el.scrollWidth > availableWidth + 1;
    const left = hasOverflow && el.scrollLeft > 1;
    const right = hasOverflow && el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
    setToolbarOverflow((current) => current.left === left && current.right === right ? current : { left, right });
  }, []);
  useIsoLayoutEffect4(() => {
    const el = toolbarRef.current;
    const outer = toolbarContainerRef.current;
    if (!el)
      return;
    updateToolbarOverflow();
    const observer = new ResizeObserver(updateToolbarOverflow);
    observer.observe(el);
    if (outer)
      observer.observe(outer);
    return () => observer.disconnect();
  }, [hasToolbar, updateToolbarOverflow]);
  const scrollToolbar = (delta) => {
    toolbarRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };
  const toolbarMaskImage = toolbarOverflow.left && toolbarOverflow.right ? "linear-gradient(to right, transparent, black 24px, black calc(100% - 24px), transparent)" : toolbarOverflow.left ? "linear-gradient(to right, transparent, black 24px)" : toolbarOverflow.right ? "linear-gradient(to right, black calc(100% - 24px), transparent)" : undefined;
  useIsoLayoutEffect4(() => {
    if (zoom !== undefined || openingZoom !== undefined || !naturalSize || !viewportSize)
      return;
    const opening = getOpeningImageZoom(naturalSize, viewportSize, openingWidth);
    const stageHeight = naturalSize.height * resolveImageZoomScale(opening, getImageZoomScales(naturalSize, viewportSize));
    if (stageHeight > viewportSize.height)
      center.current = { x: 0.5, y: viewportSize.height / 2 / stageHeight };
    setOpeningZoom(opening);
  }, [naturalSize, openingWidth, openingZoom, viewportSize, zoom]);
  const shownZoom = zoom ?? openingZoom ?? "fit";
  const scale = scales ? resolveImageZoomScale(shownZoom, scales) : undefined;
  function setZoom(next) {
    setZoomState(next);
    setOpeningZoom(next);
    onZoomChange?.(next);
  }
  return /* @__PURE__ */ jsxs5("div", {
    "data-slot": "diagram-viewer",
    "data-scroll": "none",
    "data-density": density,
    "data-zoom": shownZoom,
    className: "flex size-full min-h-0 min-w-0 flex-1 flex-col gap-2",
    children: [
      hasToolbar && /* @__PURE__ */ jsxs5("div", {
        ref: toolbarContainerRef,
        className: "flex min-w-0 shrink-0 items-center gap-2",
        children: [
          toolbarOverflow.left && /* @__PURE__ */ jsx5(Button2, {
            type: "button",
            variant: "outline",
            size: "icon-sm",
            hitArea: "large",
            density,
            "aria-label": "Scroll toolbar left",
            className: "shrink-0",
            onClick: () => scrollToolbar(-120),
            children: /* @__PURE__ */ jsx5(ChevronLeftIcon, {})
          }),
          /* @__PURE__ */ jsxs5("div", {
            ref: toolbarRef,
            "data-slot": "diagram-viewer-toolbar",
            onScroll: updateToolbarOverflow,
            style: toolbarMaskImage ? { maskImage: toolbarMaskImage, WebkitMaskImage: toolbarMaskImage } : undefined,
            className: "flex min-w-0 flex-1 flex-wrap items-center gap-2 *:shrink-0 [@media(max-height:280px)]:flex-nowrap [@media(max-height:280px)]:overflow-x-auto [@media(max-height:280px)]:[scrollbar-width:none] [@media(max-height:280px)]:[&::-webkit-scrollbar]:hidden",
            children: [
              showZoomControl && /* @__PURE__ */ jsx5(ImageZoomControl, {
                zoom: shownZoom,
                scale,
                scales,
                onZoomChange: setZoom,
                density
              }),
              toolbar
            ]
          }),
          toolbarOverflow.right && /* @__PURE__ */ jsx5(Button2, {
            type: "button",
            variant: "outline",
            size: "icon-sm",
            hitArea: "large",
            density,
            "aria-label": "Scroll toolbar right",
            className: "shrink-0",
            onClick: () => scrollToolbar(120),
            children: /* @__PURE__ */ jsx5(ChevronRightIcon, {})
          })
        ]
      }),
      /* @__PURE__ */ jsx5(ImageViewport, {
        label,
        zoom: shownZoom,
        naturalSize,
        center,
        viewportRef: mergedStageRef,
        onZoomChange: setZoom,
        onStageKeyDown,
        stageKeyShortcuts,
        children: /* @__PURE__ */ jsx5("div", {
          "data-slot": "diagram-viewer-frame",
          className: "size-full bg-card",
          children: /* @__PURE__ */ jsx5(DiagramSurface, {
            svg,
            label,
            description,
            fit: "fill"
          })
        })
      })
    ]
  });
}
// src/components/image-viewer/mermaidTheme.ts
var DARK_FALLBACK = {
  card: "#121417",
  foreground: "#eceff3",
  secondary: "#1c1f24",
  muted: "#282c33",
  mutedForeground: "#a3abb6",
  border: "#353b44",
  input: "#6f7783",
  primaryForeground: "#1a0014",
  fontFamily: '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
};
var LIGHT_FALLBACK = {
  card: "#fcfcfd",
  foreground: "#0c0e11",
  secondary: "#eef0f3",
  muted: "#e0e4ea",
  mutedForeground: "#4b535e",
  border: "#c7ccd4",
  input: "#747c88",
  primaryForeground: "#ffffff",
  fontFamily: '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
};
function toHexByte(channel) {
  return Math.max(0, Math.min(255, Math.round(channel))).toString(16).padStart(2, "0");
}
function normalizeHex(raw) {
  const trimmed = raw.trim();
  if (/^#[0-9a-f]{6}$/i.test(trimmed))
    return trimmed.toLowerCase();
  const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(trimmed);
  if (short) {
    const [, r, g, b] = short;
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  const rgb = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(trimmed);
  if (rgb)
    return `#${toHexByte(Number(rgb[1]))}${toHexByte(Number(rgb[2]))}${toHexByte(Number(rgb[3]))}`;
  return;
}
function resolveCssColorToHex(raw, fallback) {
  const direct = normalizeHex(raw);
  if (direct)
    return direct;
  const trimmed = raw.trim();
  if (!trimmed || typeof document === "undefined")
    return fallback;
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context)
    return fallback;
  context.fillStyle = fallback;
  context.fillRect(0, 0, 1, 1);
  context.fillStyle = trimmed;
  context.fillRect(0, 0, 1, 1);
  const pixel = context.getImageData(0, 0, 1, 1).data;
  if (pixel[3] === 0)
    return fallback;
  return `#${toHexByte(pixel[0] ?? 0)}${toHexByte(pixel[1] ?? 0)}${toHexByte(pixel[2] ?? 0)}`;
}
function detectDarkMode(element) {
  const themed = element?.closest("[data-theme]") ?? (typeof document !== "undefined" ? document.documentElement : null);
  const attr = themed?.getAttribute("data-theme");
  if (attr === "light")
    return false;
  if (attr === "dark")
    return true;
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  return true;
}
function getMermaidThemeConfig(element) {
  const darkMode = detectDarkMode(element);
  const fallback = darkMode ? DARK_FALLBACK : LIGHT_FALLBACK;
  const target = element ?? (typeof document !== "undefined" ? document.documentElement : undefined);
  const style = target && typeof getComputedStyle === "function" ? getComputedStyle(target) : undefined;
  const color = (token, defaultHex) => resolveCssColorToHex(style?.getPropertyValue(token) ?? "", defaultHex);
  const card = color("--card", fallback.card);
  const foreground = color("--foreground", fallback.foreground);
  const secondary = color("--secondary", fallback.secondary);
  const muted = color("--muted", fallback.muted);
  const mutedForeground = color("--muted-foreground", fallback.mutedForeground);
  const border = color("--border", fallback.border);
  const input = color("--input", fallback.input);
  const primaryForeground = color("--primary-foreground", fallback.primaryForeground);
  const fontFamily = style?.getPropertyValue("--ag-font").trim() || style?.fontFamily.trim() || fallback.fontFamily;
  return {
    theme: "base",
    darkMode,
    fontFamily,
    themeVariables: {
      darkMode,
      fontFamily,
      background: card,
      primaryColor: secondary,
      primaryTextColor: foreground,
      primaryBorderColor: input,
      secondaryColor: muted,
      secondaryTextColor: foreground,
      secondaryBorderColor: input,
      tertiaryColor: card,
      tertiaryTextColor: foreground,
      tertiaryBorderColor: border,
      mainBkg: secondary,
      nodeBorder: input,
      nodeTextColor: foreground,
      textColor: foreground,
      titleColor: foreground,
      lineColor: mutedForeground,
      defaultLinkColor: mutedForeground,
      edgeLabelBackground: card,
      clusterBkg: card,
      clusterBorder: input,
      actorBkg: secondary,
      actorBorder: input,
      actorTextColor: foreground,
      actorLineColor: input,
      signalColor: mutedForeground,
      signalTextColor: foreground,
      labelBoxBkgColor: secondary,
      labelBoxBorderColor: input,
      labelTextColor: foreground,
      loopTextColor: foreground,
      noteBkgColor: muted,
      noteBorderColor: input,
      noteTextColor: foreground,
      activationBkgColor: muted,
      activationBorderColor: mutedForeground,
      sequenceNumberColor: primaryForeground,
      errorBkgColor: muted,
      errorTextColor: foreground
    }
  };
}
// src/components/image-viewer/hooks/useMermaidTheme.ts
import { useContext, useEffect as useEffect2, useState as useState5 } from "react";
function readThemeState(element) {
  const config = getMermaidThemeConfig(element);
  return { themeKey: JSON.stringify(config), config };
}
function useMermaidTheme(element) {
  const theme = useContext(ThemeContext);
  const resolvedTheme = theme?.resolvedTheme;
  const preset = theme?.preset;
  const [state, setState] = useState5(() => readThemeState(element ?? undefined));
  useEffect2(() => {
    const target = element ?? undefined;
    const sync = () => {
      const next = readThemeState(target);
      setState((current) => current.themeKey === next.themeKey ? current : next);
    };
    sync();
    const observer = typeof MutationObserver !== "undefined" && typeof document !== "undefined" ? new MutationObserver(sync) : undefined;
    if (observer && typeof document !== "undefined") {
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme", "data-theme-preset", "class", "style"]
      });
      const scoped = target?.closest("[data-theme]");
      if (scoped && scoped !== document.documentElement) {
        observer.observe(scoped, {
          attributes: true,
          attributeFilter: ["data-theme", "data-theme-preset", "class", "style"]
        });
      }
    }
    const media = typeof window !== "undefined" && typeof window.matchMedia === "function" ? window.matchMedia("(prefers-color-scheme: dark)") : undefined;
    media?.addEventListener("change", sync);
    return () => {
      observer?.disconnect();
      media?.removeEventListener("change", sync);
    };
  }, [element, resolvedTheme, preset]);
  return state;
}
// src/components/image-viewer/ImageZoomToggle.tsx
import { ImageIcon, ScanIcon as ScanIcon2 } from "lucide-react";
import { jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
var zoomOptionFocus = "min-h-6.5 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-(length:--focus-line) focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus forced-colors:focus-visible:-outline-offset-2!";
function ImageZoomToggle({
  zoom,
  onZoomChange,
  label = "Zoom",
  size = "sm",
  orientation = "horizontal",
  layout = "content",
  disabled = false,
  className,
  density
}) {
  return /* @__PURE__ */ jsxs6(ToggleGroup2, {
    "aria-label": label,
    value: zoom === "fit" ? ["fit"] : zoom === 1 ? ["original"] : [],
    onValueChange: (value) => {
      if (value[0] !== undefined)
        onZoomChange(value[0] === "original" ? 1 : "fit");
    },
    variant: "outline",
    size,
    spacing: 0,
    orientation,
    layout,
    disabled,
    density,
    className: cn2(phoneControlClasses, className),
    children: [
      /* @__PURE__ */ jsxs6(ToggleGroupItem2, {
        value: "fit",
        className: zoomOptionFocus,
        children: [
          /* @__PURE__ */ jsx6(ScanIcon2, {
            "data-icon": "inline-start"
          }),
          "Fit to screen"
        ]
      }),
      /* @__PURE__ */ jsxs6(ToggleGroupItem2, {
        value: "original",
        className: zoomOptionFocus,
        children: [
          /* @__PURE__ */ jsx6(ImageIcon, {
            "data-icon": "inline-start"
          }),
          "Original size"
        ]
      })
    ]
  });
}
// src/components/image-viewer/ImageRegionSelect.tsx
import { useRef as useRef5, useState as useState6 } from "react";

// src/components/image-viewer/getNormalizedImagePoint.ts
function clampUnit2(value) {
  return Math.min(1, Math.max(0, value));
}
function getNormalizedImagePoint(point, box) {
  return {
    x: box.width > 0 ? clampUnit2((point.clientX - box.left) / box.width) : 0,
    y: box.height > 0 ? clampUnit2((point.clientY - box.top) / box.height) : 0
  };
}

// src/components/image-viewer/imageRegion.ts
var IMAGE_REGION_STEP = 0.05;
var MIN_IMAGE_REGION_SIZE = 0.01;
var DEFAULT_SIZE = 0.5;
function clamp2(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function round(value) {
  return Math.round(value * 1e4) / 1e4;
}
function clampImageRegion(region) {
  const width = clamp2(region.width, MIN_IMAGE_REGION_SIZE, 1);
  const height = clamp2(region.height, MIN_IMAGE_REGION_SIZE, 1);
  return {
    x: round(clamp2(region.x, 0, 1 - width)),
    y: round(clamp2(region.y, 0, 1 - height)),
    width: round(width),
    height: round(height)
  };
}
function placeImageRegion(center = { x: 0.5, y: 0.5 }) {
  return clampImageRegion({
    x: center.x - DEFAULT_SIZE / 2,
    y: center.y - DEFAULT_SIZE / 2,
    width: DEFAULT_SIZE,
    height: DEFAULT_SIZE
  });
}
function getImageRegionFromCorners(first, second) {
  return clampImageRegion({
    x: Math.min(first.x, second.x),
    y: Math.min(first.y, second.y),
    width: Math.abs(second.x - first.x),
    height: Math.abs(second.y - first.y)
  });
}
function applyImageRegionKey(region, key, isResize, step = IMAGE_REGION_STEP) {
  const delta = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[key];
  if (!delta)
    return;
  const [dx = 0, dy = 0] = delta;
  if (isResize)
    return clampImageRegion({ ...region, width: region.width + dx, height: region.height + dy });
  return clampImageRegion({ ...region, x: region.x + dx, y: region.y + dy });
}
function percent(value) {
  return `${round(value * 100)}%`;
}
function formatImageRegion(region) {
  return `Region ${percent(region.width)} × ${percent(region.height)} at ${percent(region.x)}, ${percent(region.y)}`;
}

// src/components/image-viewer/ImageRegionMarker.tsx
import { cva } from "class-variance-authority";
import { jsx as jsx7 } from "react/jsx-runtime";
var imageRegionMarkerVariants = cva("pointer-events-none absolute rounded-xs shadow-[0_0_0_4px_var(--background)] ring-1 ring-background outline-2 outline-offset-1 forced-colors:outline-[Highlight]", {
  variants: {
    variant: {
      comment: "bg-primary/10 outline-primary [--region-edge:var(--primary)]",
      draft: "bg-primary/10 outline-dashed outline-primary [--region-edge:var(--primary)]",
      difference: "bg-warning/5 outline-dashed outline-warning/80 [--region-edge:var(--warning)]"
    }
  },
  defaultVariants: { variant: "comment" }
});
function ImageRegionMarker({
  variant,
  active = false,
  region,
  className,
  style,
  ...props
}) {
  return /* @__PURE__ */ jsx7("div", {
    "data-slot": "image-region-marker",
    "data-variant": variant ?? "comment",
    "data-active": active ? "" : undefined,
    className: cn2(imageRegionMarkerVariants({ variant }), active && "z-10 outline-[3px]", active && variant === "difference" && "bg-warning/20 shadow-[0_0_0_5px_var(--background)] outline-solid outline-warning", className),
    style: region ? { ...style, ...region } : style,
    ...props
  });
}
function ImageRegionMarkerBadge({
  position,
  interactive = true,
  className,
  style,
  ...props
}) {
  return /* @__PURE__ */ jsx7("div", {
    "data-slot": "image-region-marker-badge",
    "data-interactive": interactive,
    className: cn2("absolute z-10 rounded-sm shadow-[0_0_0_4px_var(--background)] outline-2 outline-(--region-edge,var(--primary)) forced-colors:outline-[Highlight]", interactive ? "pointer-events-auto" : "pointer-events-none", className),
    style: position ? { ...style, ...position } : style,
    ...props
  });
}

// src/components/image-viewer/ImageRegionSelect.tsx
import { jsx as jsx8 } from "react/jsx-runtime";
var MINIMUM_DRAG = 4;
function toRegion(start, end) {
  return {
    x: Math.min(start.x, end.x),
    y: Math.min(start.y, end.y),
    width: Math.abs(end.x - start.x),
    height: Math.abs(end.y - start.y)
  };
}
function toBox(region) {
  return {
    left: `${region.x * 100}%`,
    top: `${region.y * 100}%`,
    width: `${region.width * 100}%`,
    height: `${region.height * 100}%`
  };
}
function ImageRegionSelect({ region, onRegionChange, onStart }) {
  const drag = useRef5(null);
  const pendingClick = useRef5(null);
  const [draft, setDraft] = useState6();
  const point = (event) => getNormalizedImagePoint(event, event.currentTarget.getBoundingClientRect());
  function cancel() {
    drag.current = null;
    setDraft(undefined);
  }
  function click(at) {
    const pending = pendingClick.current;
    if (pending && pending.region === region) {
      pendingClick.current = null;
      onRegionChange(getImageRegionFromCorners(pending.point, at));
      return;
    }
    const placed = placeImageRegion(at);
    pendingClick.current = { point: at, region: placed };
    onRegionChange(placed);
  }
  const shown = draft ?? region;
  return /* @__PURE__ */ jsx8("div", {
    "data-slot": "image-region-select",
    className: "absolute inset-0 cursor-crosshair touch-none",
    onPointerDown: (event) => {
      if (drag.current) {
        if (drag.current.pointerId !== event.pointerId)
          cancel();
        return;
      }
      if (event.pointerType === "mouse" && event.button !== 0)
        return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      const start = point(event);
      onStart?.(start);
      drag.current = { pointerId: event.pointerId, start };
    },
    onPointerMove: (event) => {
      const current = drag.current;
      if (current?.pointerId !== event.pointerId)
        return;
      const moved = toRegion(current.start, point(event));
      const bounds = event.currentTarget.getBoundingClientRect();
      if (moved.width * bounds.width >= MINIMUM_DRAG || moved.height * bounds.height >= MINIMUM_DRAG)
        setDraft(moved);
    },
    onPointerUp: (event) => {
      const current = drag.current;
      if (current?.pointerId !== event.pointerId)
        return;
      cancel();
      const end = point(event);
      const dragged = toRegion(current.start, end);
      const bounds = event.currentTarget.getBoundingClientRect();
      if (dragged.width * bounds.width < MINIMUM_DRAG && dragged.height * bounds.height < MINIMUM_DRAG) {
        click(end);
        return;
      }
      pendingClick.current = null;
      onRegionChange(dragged);
    },
    onPointerCancel: cancel,
    children: shown && /* @__PURE__ */ jsx8(ImageRegionMarker, {
      variant: "draft",
      role: draft ? undefined : "img",
      "aria-hidden": draft ? "true" : undefined,
      "aria-label": draft ? undefined : formatImageRegion(shown),
      "data-slot": "image-region-select-draft",
      region: toBox(shown)
    })
  });
}
// src/components/image-viewer/ImageRegionFields.tsx
import { useId as useId2 } from "react";
import { jsx as jsx9, jsxs as jsxs7 } from "react/jsx-runtime";
var FIELDS = [
  ["x", "Left"],
  ["y", "Top"],
  ["width", "Width"],
  ["height", "Height"]
];
function toPercent(value) {
  return Math.round(value * 1000) / 10;
}
function ImageRegionFields({
  region,
  onRegionChange,
  label = "Region",
  className,
  density
}) {
  const id = useId2();
  return /* @__PURE__ */ jsxs7("div", {
    role: "group",
    "aria-label": label,
    "data-slot": "image-region-fields",
    "data-density": density,
    className: cn2("flex flex-wrap items-end gap-control-gap", className),
    children: [
      FIELDS.map(([key, name]) => /* @__PURE__ */ jsxs7(Field2, {
        className: "w-24",
        children: [
          /* @__PURE__ */ jsxs7(FieldLabel2, {
            htmlFor: `${id}-${key}`,
            children: [
              name,
              /* @__PURE__ */ jsx9("span", {
                className: "sr-only",
                children: " (%)"
              })
            ]
          }),
          /* @__PURE__ */ jsx9(NumberField2, {
            id: `${id}-${key}`,
            density,
            value: toPercent(region[key]),
            min: 0,
            max: 100,
            step: 1,
            smallStep: 0.1,
            format: { maximumFractionDigits: 1 },
            onValueChange: (value) => {
              if (value === null)
                return;
              onRegionChange(clampImageRegion({ ...region, [key]: value / 100 }));
            },
            children: /* @__PURE__ */ jsxs7(NumberFieldGroup2, {
              children: [
                /* @__PURE__ */ jsx9(NumberFieldInput2, {
                  className: "pe-1",
                  "aria-describedby": `${id}-unit`
                }),
                /* @__PURE__ */ jsx9("span", {
                  "aria-hidden": "true",
                  "data-slot": "image-region-unit",
                  className: "flex shrink-0 items-center pe-2 text-xs text-muted-foreground select-none",
                  children: "%"
                })
              ]
            })
          })
        ]
      }, key)),
      /* @__PURE__ */ jsx9("span", {
        id: `${id}-unit`,
        className: "sr-only",
        children: "percent of the image"
      })
    ]
  });
}
// src/components/image-viewer/ImageGallery.tsx
import { useControlled as useControlled3 } from "@base-ui/utils/useControlled";
import { ChevronLeftIcon as ChevronLeftIcon2, ChevronRightIcon as ChevronRightIcon2, LayoutGridIcon } from "lucide-react";
import {
  useRef as useRef6,
  useState as useState7
} from "react";
import { jsx as jsx10, jsxs as jsxs8, Fragment } from "react/jsx-runtime";
function CompareAllPane({
  item,
  zoom,
  center,
  onZoomChange,
  viewportRef,
  onViewportScroll,
  footer
}) {
  const [image, imageHandlers] = useImageLoad(item.src);
  return /* @__PURE__ */ jsxs8("section", {
    "aria-label": item.label,
    "data-slot": "image-gallery-compare-pane",
    "data-selected": item.selected ? "" : undefined,
    className: cn2("flex min-w-0 flex-col overflow-hidden rounded-md border bg-background", item.selected ? "border-primary ring-1 ring-primary" : "border-border"),
    children: [
      /* @__PURE__ */ jsxs8("div", {
        "data-slot": "image-gallery-compare-header",
        className: "flex h-control shrink-0 items-center justify-between gap-2 border-b border-border px-control-x text-xs font-medium text-foreground",
        children: [
          /* @__PURE__ */ jsx10("span", {
            className: "truncate",
            children: item.label
          }),
          item.selected && /* @__PURE__ */ jsx10(Badge2, {
            variant: "default",
            children: "Chosen"
          })
        ]
      }),
      /* @__PURE__ */ jsx10("div", {
        className: cn2("flex w-full shrink-0 p-2", zoom === "fit" ? "aspect-[16/10]" : "h-[min(60dvh,32rem)]"),
        children: /* @__PURE__ */ jsx10(ImageViewport, {
          label: item.label,
          zoom,
          naturalSize: image.size,
          center,
          onZoomChange,
          viewportRef,
          onViewportScroll,
          allowVerticalScroll: true,
          fallback: image.status === "error" ? /* @__PURE__ */ jsx10("p", {
            className: "m-auto p-panel text-center text-sm text-muted-foreground",
            children: "Image could not be loaded."
          }) : undefined,
          children: /* @__PURE__ */ jsx10("img", {
            src: item.src,
            alt: item.alt,
            draggable: false,
            "data-slot": "image-gallery-compare-image",
            className: "block size-full outline-1 -outline-offset-1 outline-media-edge select-none",
            onLoad: imageHandlers.onLoad,
            onError: imageHandlers.onError
          })
        })
      }),
      (item.description || footer !== undefined && footer !== null) && /* @__PURE__ */ jsxs8("div", {
        "data-slot": "image-gallery-compare-footer",
        className: "flex flex-1 shrink-0 flex-col justify-between gap-2 border-t border-border p-panel-sm",
        children: [
          item.description && /* @__PURE__ */ jsx10("p", {
            className: "text-xs text-muted-foreground",
            children: item.description
          }),
          footer !== undefined && footer !== null && /* @__PURE__ */ jsx10("div", {
            className: "flex items-center justify-between gap-2",
            children: footer
          })
        ]
      })
    ]
  });
}
function isFitted(stage) {
  return stage.closest("[data-slot=image-viewer]")?.getAttribute("data-zoom") === "fit";
}
function ImageGallery({
  items,
  index,
  onIndexChange,
  openingWidth,
  label,
  previousLabel = "Previous image",
  nextLabel = "Next image",
  toolbar,
  overlay,
  imageRef,
  stageRef,
  onStageKeyDown,
  stageKeyShortcuts,
  compareAll: compareAllProp,
  defaultCompareAll = false,
  onCompareAllChange,
  allowCompareAll,
  compareAllLabel = "Compare all",
  renderItemFooter,
  density
}) {
  const [announcement, setAnnouncement] = useState7("");
  const [compareZoom, setCompareZoom] = useState7("fit");
  const [isComparingAll, setCompareAllState] = useControlled3({
    controlled: compareAllProp,
    default: defaultCompareAll,
    name: "ImageGallery",
    state: "compareAll"
  });
  const compareCenter = useRef6({ x: 0.5, y: 0.5 });
  const compareViewports = useRef6(new Map);
  const expectedScrollRef = useRef6(new WeakMap);
  const item = items[index];
  const count = items.length;
  const canCompareAll = count > 1 && (allowCompareAll ?? (compareAllProp !== undefined || onCompareAllChange !== undefined || renderItemFooter !== undefined));
  function setCompareAll(next) {
    setCompareAllState(next);
    onCompareAllChange?.(next);
  }
  function step(next) {
    const target = items[next];
    if (!target)
      return;
    setAnnouncement(`${target.label} · ${next + 1} of ${count}`);
    onIndexChange(next);
  }
  function handleStageKey(event) {
    onStageKeyDown?.(event);
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight")
      return;
    if (!isFitted(event.currentTarget))
      return;
    event.preventDefault();
    step(event.key === "ArrowLeft" ? index - 1 : index + 1);
  }
  function syncCompareScroll(sourceKey, source) {
    const expected = expectedScrollRef.current.get(source);
    expectedScrollRef.current.delete(source);
    if (expected?.left === source.scrollLeft && expected.top === source.scrollTop)
      return;
    for (const [key, target] of compareViewports.current) {
      if (key === sourceKey)
        continue;
      const previous = { left: target.scrollLeft, top: target.scrollTop };
      target.scrollLeft = source.scrollLeft;
      target.scrollTop = source.scrollTop;
      if (target.scrollLeft !== previous.left || target.scrollTop !== previous.top) {
        expectedScrollRef.current.set(target, { left: target.scrollLeft, top: target.scrollTop });
      }
    }
  }
  if (!item)
    return /* @__PURE__ */ jsx10("div", {
      "data-slot": "image-gallery",
      "data-density": density
    });
  if (canCompareAll && isComparingAll) {
    return /* @__PURE__ */ jsxs8("div", {
      "data-slot": "image-gallery",
      "data-mode": "compare-all",
      "data-scroll": "none",
      "data-density": density,
      className: "@container flex size-full min-h-0 min-w-0 flex-1 flex-col gap-2",
      children: [
        /* @__PURE__ */ jsxs8("div", {
          "data-slot": "image-gallery-toolbar",
          className: "flex shrink-0 flex-wrap items-center gap-2 border-b border-border pb-2 *:shrink-0",
          children: [
            /* @__PURE__ */ jsx10(ImageZoomToggle, {
              zoom: compareZoom,
              onZoomChange: setCompareZoom,
              density
            }),
            /* @__PURE__ */ jsxs8(Toggle2, {
              variant: "outline",
              size: "sm",
              density,
              pressed: true,
              onPressedChange: setCompareAll,
              children: [
                /* @__PURE__ */ jsx10(LayoutGridIcon, {
                  "data-icon": "inline-start"
                }),
                compareAllLabel
              ]
            })
          ]
        }),
        /* @__PURE__ */ jsx10("div", {
          "data-slot": "image-gallery-compare-grid",
          className: cn2("grid min-h-0 min-w-0 flex-1 auto-rows-max content-start grid-cols-1 gap-3 overflow-y-auto px-0.5 pt-1 pb-2", count === 2 ? "@2xl:grid-cols-2" : "@xl:grid-cols-2 @3xl:grid-cols-3"),
          children: items.map((entry, entryIndex) => /* @__PURE__ */ jsx10(CompareAllPane, {
            item: entry,
            zoom: compareZoom,
            center: compareCenter,
            onZoomChange: setCompareZoom,
            viewportRef: (node) => {
              if (node)
                compareViewports.current.set(entry.key, node);
              else
                compareViewports.current.delete(entry.key);
            },
            onViewportScroll: (viewport) => syncCompareScroll(entry.key, viewport),
            footer: renderItemFooter?.(entry, entryIndex)
          }, entry.key))
        }),
        /* @__PURE__ */ jsx10("p", {
          role: "status",
          "data-slot": "image-gallery-status",
          className: "sr-only",
          children: announcement
        })
      ]
    });
  }
  return /* @__PURE__ */ jsxs8("div", {
    "data-slot": "image-gallery",
    "data-mode": "single",
    "data-scroll": "none",
    "data-density": density,
    className: "flex size-full min-h-0 min-w-0 flex-1 flex-col",
    children: [
      /* @__PURE__ */ jsx10(ImageViewer, {
        src: item.src,
        alt: item.alt,
        label: label ?? item.label,
        openingWidth,
        showZoomControl: true,
        imageRef,
        stageRef,
        overlay,
        onStageKeyDown: handleStageKey,
        stageKeyShortcuts,
        density,
        toolbar: /* @__PURE__ */ jsxs8(Fragment, {
          children: [
            /* @__PURE__ */ jsxs8("div", {
              role: "group",
              "aria-label": "Images",
              "data-slot": "image-gallery-stepper",
              className: "flex items-center gap-control-gap",
              children: [
                /* @__PURE__ */ jsx10(Button2, {
                  variant: "outline",
                  size: "icon-sm",
                  hitArea: "large",
                  density,
                  "aria-label": previousLabel,
                  disabledReason: index === 0 ? "This is the first image" : undefined,
                  onClick: () => step(index - 1),
                  children: /* @__PURE__ */ jsx10(ChevronLeftIcon2, {})
                }),
                /* @__PURE__ */ jsxs8("span", {
                  "data-slot": "image-gallery-position",
                  className: "text-xs text-muted-foreground tabular-nums",
                  children: [
                    index + 1,
                    " of ",
                    count
                  ]
                }),
                /* @__PURE__ */ jsx10(Button2, {
                  variant: "outline",
                  size: "icon-sm",
                  hitArea: "large",
                  density,
                  "aria-label": nextLabel,
                  disabledReason: index === count - 1 ? "This is the last image" : undefined,
                  onClick: () => step(index + 1),
                  children: /* @__PURE__ */ jsx10(ChevronRightIcon2, {})
                })
              ]
            }),
            canCompareAll && /* @__PURE__ */ jsxs8(Toggle2, {
              variant: "outline",
              size: "sm",
              density,
              pressed: false,
              onPressedChange: setCompareAll,
              children: [
                /* @__PURE__ */ jsx10(LayoutGridIcon, {
                  "data-icon": "inline-start"
                }),
                compareAllLabel
              ]
            }),
            toolbar
          ]
        })
      }),
      /* @__PURE__ */ jsx10("p", {
        role: "status",
        "data-slot": "image-gallery-status",
        className: "sr-only",
        children: announcement
      })
    ]
  });
}
// src/components/image-viewer/MediaShell.tsx
import { jsx as jsx11, jsxs as jsxs9 } from "react/jsx-runtime";
function MediaShell({
  open,
  onOpenChange,
  title,
  description,
  children,
  density
}) {
  return /* @__PURE__ */ jsx11(Dialog2, {
    open,
    onOpenChange,
    children: /* @__PURE__ */ jsxs9(DialogContent2, {
      size: "fullscreen",
      density,
      "data-slot": "media-shell",
      className: "[@media(max-height:280px)]:gap-1.5 [@media(max-height:280px)]:[--ag-panel-padding:8px]",
      children: [
        /* @__PURE__ */ jsxs9(DialogHeader2, {
          children: [
            /* @__PURE__ */ jsx11(DialogTitle2, {
              className: "truncate",
              children: title
            }),
            description !== undefined && /* @__PURE__ */ jsx11(DialogDescription2, {
              className: "[@media(max-height:280px)]:sr-only",
              children: description
            })
          ]
        }),
        /* @__PURE__ */ jsx11("div", {
          "data-slot": "media-shell-stage",
          "data-scroll": "none",
          className: "flex min-h-0 min-w-0 flex-1 flex-col",
          children
        })
      ]
    })
  });
}
// src/components/image-viewer/ImageComparison.tsx
import { useControlled as useControlled4 } from "@base-ui/utils/useControlled";
import { useMergedRefs as useMergedRefs4 } from "@base-ui/utils/useMergedRefs";
import { useRef as useRef8, useState as useState9 } from "react";

// src/components/image-viewer/ImageComparisonToolbar.tsx
import {
  ArrowLeftRightIcon,
  ChevronLeftIcon as ChevronLeftIcon3,
  ChevronRightIcon as ChevronRightIcon3,
  Columns2Icon,
  EyeIcon,
  MessageSquarePlusIcon,
  PanelLeftIcon,
  PanelRightIcon,
  Rows2Icon,
  SeparatorVerticalIcon,
  SquareSplitHorizontalIcon
} from "lucide-react";
import { useId as useId3 } from "react";
import { jsx as jsx12, jsxs as jsxs10 } from "react/jsx-runtime";
function ToolbarSection({ title, titleId, children }) {
  return /* @__PURE__ */ jsxs10("div", {
    "data-slot": "image-comparison-toolbar-section",
    className: "flex max-w-full grow items-center @md:grow-0",
    children: [
      /* @__PURE__ */ jsx12("span", {
        id: titleId,
        className: "sr-only",
        children: title
      }),
      children
    ]
  });
}
function toMode(value) {
  return value === "swipe" || value === "side-by-side" ? value : "toggle";
}
function isPeekKey(event) {
  return event.key === " " || event.key === "Enter";
}
function describeDifferences(differences, showDifferences) {
  if (differences.status === "unavailable")
    return differences.reason;
  if (!showDifferences)
    return "";
  if (differences.status !== "ready")
    return "Comparing pixels…";
  const count = differences.diff.regions.length;
  if (count === 0)
    return "No visible differences";
  return `${count} changed ${count === 1 ? "region" : "regions"}`;
}
function formatSize(size) {
  return `${size.width} × ${size.height}`;
}
var tightControlClasses = "in-data-[density=touch]:@max-md:[--ag-control-gap:6px] in-data-[density=touch]:@max-md:[--ag-control-x:10px]";
var segmentClasses = cn2("w-full *:grow @md:w-fit @md:*:grow-0", tightControlClasses);
var iconSegmentClasses = cn2(segmentClasses, "@max-[18rem]:*:[--ag-control-x:6px]! @max-[20.25rem]:*:ps-control-x! @max-[20.25rem]:[&_[data-icon]]:hidden", "@max-[18rem]:*:h-auto @max-[18rem]:*:min-h-[max(1.625rem,var(--spacing-control-sm))] @max-[18rem]:*:min-w-min @max-[18rem]:*:shrink @max-[18rem]:*:self-stretch @max-[18rem]:*:py-1 @max-[18rem]:*:text-balance @max-[18rem]:*:whitespace-normal");
var buttonClasses = cn2("grow gap-control-gap @md:grow-0", tightControlClasses);
function ImageComparisonToolbar({
  mode,
  onModeChange,
  side,
  onSideChange,
  orientation,
  onOrientationChange,
  zoom,
  onZoomChange,
  showZoomControl = false,
  zoomScale,
  zoomScales,
  showDifferences,
  onShowDifferencesChange,
  differences,
  activeRegionIndex,
  onStepChange,
  onCommentActiveDifference,
  onPeekChange,
  beforeLabel,
  afterLabel,
  beforeSize,
  afterSize,
  toolbar,
  density
}) {
  const id = useId3();
  const isUnavailable = differences.status === "unavailable";
  const regionCount = showDifferences && differences.status === "ready" ? differences.diff.regions.length : 0;
  const hasStepper = regionCount > 0;
  const releasePeek = () => onPeekChange(false);
  const statusText = describeDifferences(differences, showDifferences);
  const sizeMismatch = beforeSize && afterSize && (beforeSize.width !== afterSize.width || beforeSize.height !== afterSize.height) ? `Sizes differ: ${beforeLabel} ${formatSize(beforeSize)}, ${afterLabel} ${formatSize(afterSize)}. ` + `${beforeLabel} is fitted inside the ${afterLabel} image box.` : undefined;
  const holdLabel = `Hold to show ${side === "before" ? "after" : "before"}`;
  return /* @__PURE__ */ jsxs10("div", {
    role: "group",
    "aria-label": "Comparison controls",
    "data-slot": "image-comparison-toolbar",
    "data-density": density,
    className: "flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-b border-border p-2",
    children: [
      /* @__PURE__ */ jsxs10("div", {
        "data-slot": "image-comparison-toolbar-view",
        className: "flex min-w-0 basis-full flex-col gap-2 @md:flex-row @md:flex-wrap @md:items-center @md:justify-between @5xl:basis-auto @5xl:justify-start",
        children: [
          /* @__PURE__ */ jsx12(ToolbarSection, {
            title: "Mode",
            titleId: `${id}-mode`,
            children: /* @__PURE__ */ jsxs10(ToggleGroup2, {
              "aria-labelledby": `${id}-mode`,
              required: true,
              value: [mode],
              onValueChange: (value) => onModeChange(toMode(value[0])),
              variant: "outline",
              size: "sm",
              spacing: 0,
              density,
              className: iconSegmentClasses,
              children: [
                /* @__PURE__ */ jsxs10(ToggleGroupItem2, {
                  value: "toggle",
                  children: [
                    /* @__PURE__ */ jsx12(ArrowLeftRightIcon, {
                      "data-icon": "inline-start"
                    }),
                    "Toggle"
                  ]
                }),
                /* @__PURE__ */ jsxs10(ToggleGroupItem2, {
                  value: "swipe",
                  children: [
                    /* @__PURE__ */ jsx12(SeparatorVerticalIcon, {
                      "data-icon": "inline-start"
                    }),
                    "Swipe"
                  ]
                }),
                /* @__PURE__ */ jsxs10(ToggleGroupItem2, {
                  value: "side-by-side",
                  children: [
                    /* @__PURE__ */ jsx12(SquareSplitHorizontalIcon, {
                      "data-icon": "inline-start"
                    }),
                    "Side by side"
                  ]
                })
              ]
            })
          }),
          mode === "toggle" && /* @__PURE__ */ jsxs10("div", {
            className: "flex flex-wrap items-center gap-2",
            children: [
              /* @__PURE__ */ jsx12(ToolbarSection, {
                title: "Shown image",
                titleId: `${id}-side`,
                children: /* @__PURE__ */ jsxs10(ToggleGroup2, {
                  "aria-labelledby": `${id}-side`,
                  "aria-keyshortcuts": "B A",
                  required: true,
                  value: [side],
                  onValueChange: (value) => onSideChange(value[0] === "before" ? "before" : "after"),
                  variant: "outline",
                  size: "sm",
                  spacing: 0,
                  density,
                  className: segmentClasses,
                  children: [
                    /* @__PURE__ */ jsxs10(ToggleGroupItem2, {
                      value: "before",
                      children: [
                        /* @__PURE__ */ jsx12(PanelLeftIcon, {
                          "data-icon": "inline-start"
                        }),
                        beforeLabel
                      ]
                    }),
                    /* @__PURE__ */ jsxs10(ToggleGroupItem2, {
                      value: "after",
                      children: [
                        /* @__PURE__ */ jsx12(PanelRightIcon, {
                          "data-icon": "inline-start"
                        }),
                        afterLabel
                      ]
                    })
                  ]
                })
              }),
              /* @__PURE__ */ jsxs10(Button2, {
                variant: "outline",
                size: "sm",
                density,
                className: cn2("touch-none", buttonClasses),
                "aria-label": holdLabel,
                title: holdLabel,
                onPointerDown: (event) => {
                  if (event.button === 0)
                    onPeekChange(true);
                },
                onPointerUp: releasePeek,
                onPointerLeave: releasePeek,
                onPointerCancel: releasePeek,
                onKeyDown: (event) => {
                  if (isPeekKey(event))
                    onPeekChange(true);
                },
                onKeyUp: (event) => {
                  if (isPeekKey(event))
                    releasePeek();
                },
                onBlur: releasePeek,
                onContextMenu: (event) => event.preventDefault(),
                children: [
                  /* @__PURE__ */ jsx12(EyeIcon, {
                    "data-icon": "inline-start"
                  }),
                  holdLabel
                ]
              })
            ]
          }),
          mode === "side-by-side" && /* @__PURE__ */ jsx12(ToolbarSection, {
            title: "Orientation",
            titleId: `${id}-orientation`,
            children: /* @__PURE__ */ jsxs10(ToggleGroup2, {
              "aria-labelledby": `${id}-orientation`,
              required: true,
              value: [orientation],
              onValueChange: (value) => onOrientationChange(value[0] === "vertical" ? "vertical" : "horizontal"),
              variant: "outline",
              size: "sm",
              spacing: 0,
              density,
              className: segmentClasses,
              children: [
                /* @__PURE__ */ jsxs10(ToggleGroupItem2, {
                  value: "horizontal",
                  children: [
                    /* @__PURE__ */ jsx12(Columns2Icon, {
                      "data-icon": "inline-start"
                    }),
                    "Horizontal"
                  ]
                }),
                /* @__PURE__ */ jsxs10(ToggleGroupItem2, {
                  value: "vertical",
                  children: [
                    /* @__PURE__ */ jsx12(Rows2Icon, {
                      "data-icon": "inline-start"
                    }),
                    "Vertical"
                  ]
                })
              ]
            })
          }),
          toolbar && /* @__PURE__ */ jsx12("div", {
            "data-slot": "image-comparison-toolbar-extra",
            className: "flex min-w-0 flex-wrap items-center gap-2",
            children: toolbar
          })
        ]
      }),
      /* @__PURE__ */ jsxs10("div", {
        "data-slot": "image-comparison-toolbar-display",
        className: "flex min-w-0 grow basis-full flex-col gap-x-4 gap-y-2 @md:flex-row @md:flex-wrap @md:items-center @md:justify-between @5xl:basis-auto",
        children: [
          /* @__PURE__ */ jsx12(ToolbarSection, {
            title: "Zoom",
            titleId: `${id}-zoom`,
            children: showZoomControl ? /* @__PURE__ */ jsx12(ImageZoomControl, {
              zoom,
              scale: zoomScale,
              scales: zoomScales,
              onZoomChange,
              density
            }) : /* @__PURE__ */ jsx12(ImageZoomToggle, {
              zoom,
              onZoomChange,
              density,
              className: iconSegmentClasses
            })
          }),
          /* @__PURE__ */ jsxs10("div", {
            className: "flex min-w-0 flex-col gap-x-4 gap-y-2 @md:flex-row @md:flex-wrap @md:items-center",
            children: [
              /* @__PURE__ */ jsxs10("div", {
                className: "flex min-w-0 items-start gap-2",
                children: [
                  /* @__PURE__ */ jsx12(Switch2, {
                    id: `${id}-differences`,
                    "aria-labelledby": `${id}-differences-label`,
                    "aria-describedby": `${id}-differences-status`,
                    checked: showDifferences && !isUnavailable,
                    disabled: isUnavailable,
                    onCheckedChange: onShowDifferencesChange
                  }),
                  /* @__PURE__ */ jsxs10("div", {
                    className: "flex min-w-0 flex-wrap items-center gap-x-2",
                    children: [
                      /* @__PURE__ */ jsx12("div", {
                        className: "group flex h-(--ag-switch-h) items-center",
                        "data-disabled": isUnavailable,
                        children: /* @__PURE__ */ jsx12(Label2, {
                          id: `${id}-differences-label`,
                          htmlFor: `${id}-differences`,
                          className: "cursor-pointer whitespace-nowrap",
                          children: "Highlight differences"
                        })
                      }),
                      /* @__PURE__ */ jsx12("p", {
                        id: `${id}-differences-status`,
                        role: "status",
                        className: hasStepper || !statusText ? "sr-only" : "min-w-0 text-xs text-muted-foreground",
                        children: statusText
                      })
                    ]
                  })
                ]
              }),
              hasStepper && /* @__PURE__ */ jsxs10("div", {
                role: "group",
                "aria-label": "Changed regions",
                "data-slot": "image-comparison-stepper",
                className: "flex min-w-0 flex-wrap items-center gap-2",
                children: [
                  /* @__PURE__ */ jsxs10("span", {
                    "data-slot": "image-comparison-legend",
                    className: "flex items-center gap-1.5 text-xs whitespace-nowrap text-muted-foreground",
                    children: [
                      /* @__PURE__ */ jsx12("span", {
                        "aria-hidden": "true",
                        className: "mx-[3px] size-2.5 shrink-0 rounded-xs bg-warning/10 ring-1 ring-background outline-2 outline-offset-1 outline-warning"
                      }),
                      /* @__PURE__ */ jsx12("span", {
                        className: "hidden @md:inline @5xl:hidden @7xl:inline",
                        children: "Changed region"
                      }),
                      /* @__PURE__ */ jsx12("span", {
                        "aria-hidden": "true",
                        className: "hidden @md:inline @5xl:hidden @7xl:inline",
                        children: "·"
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsxs10("span", {
                    "data-slot": "image-comparison-change-count",
                    className: "me-auto text-xs whitespace-nowrap text-muted-foreground tabular-nums",
                    children: [
                      "Change ",
                      activeRegionIndex + 1,
                      " of ",
                      regionCount
                    ]
                  }),
                  /* @__PURE__ */ jsxs10("div", {
                    className: "flex items-center gap-2",
                    children: [
                      /* @__PURE__ */ jsx12(Button2, {
                        variant: "outline",
                        size: "icon-sm",
                        density,
                        "aria-label": "Previous change",
                        "aria-keyshortcuts": "Shift+N",
                        onClick: () => onStepChange(-1),
                        children: /* @__PURE__ */ jsx12(ChevronLeftIcon3, {
                          className: "rtl:rotate-180"
                        })
                      }),
                      /* @__PURE__ */ jsx12(Button2, {
                        variant: "outline",
                        size: "icon-sm",
                        density,
                        "aria-label": "Next change",
                        "aria-keyshortcuts": "N",
                        onClick: () => onStepChange(1),
                        children: /* @__PURE__ */ jsx12(ChevronRightIcon3, {
                          className: "rtl:rotate-180"
                        })
                      })
                    ]
                  }),
                  onCommentActiveDifference && /* @__PURE__ */ jsxs10(Button2, {
                    variant: "outline",
                    className: buttonClasses,
                    size: "sm",
                    density,
                    "aria-label": `Comment on change ${activeRegionIndex + 1} of ${regionCount}`,
                    onClick: onCommentActiveDifference,
                    children: [
                      /* @__PURE__ */ jsx12(MessageSquarePlusIcon, {
                        "data-icon": "inline-start"
                      }),
                      "Comment on change"
                    ]
                  })
                ]
              })
            ]
          })
        ]
      }),
      sizeMismatch && /* @__PURE__ */ jsx12("p", {
        "data-slot": "image-comparison-size-mismatch",
        className: "basis-full text-xs text-muted-foreground",
        children: sizeMismatch
      })
    ]
  });
}

// src/components/image-viewer/ImageDifferenceOverlay.tsx
import { jsx as jsx13 } from "react/jsx-runtime";
var REGION_PADDING_PX = 8;
var OUTLINE_REACH = "5px";
function getSpan(start, length, total) {
  const [from, to] = [start / total * 100, (start + length) / total * 100];
  const startEdge = `max(${OUTLINE_REACH}, ${from}%)`;
  return { start: startEdge, length: `calc(min(100% - ${OUTLINE_REACH}, ${to}%) - ${startEdge})` };
}
function padRegion(region, diff) {
  const left = Math.max(0, region.x - REGION_PADDING_PX);
  const top = Math.max(0, region.y - REGION_PADDING_PX);
  const right = Math.min(diff.width, region.x + region.width + REGION_PADDING_PX);
  const bottom = Math.min(diff.height, region.y + region.height + REGION_PADDING_PX);
  return { x: left, y: top, width: right - left, height: bottom - top };
}
function ImageDifferenceOverlay({ diff, activeIndex }) {
  return /* @__PURE__ */ jsx13("div", {
    "data-slot": "image-difference-overlay",
    "aria-hidden": "true",
    className: "pointer-events-none absolute inset-0",
    children: diff.regions.map((region, index) => {
      const padded = padRegion(region, diff);
      const horizontal = getSpan(padded.x, padded.width, diff.width);
      const vertical = getSpan(padded.y, padded.height, diff.height);
      return /* @__PURE__ */ jsx13(ImageRegionMarker, {
        "data-slot": "image-difference-region",
        variant: "difference",
        active: index === activeIndex,
        region: {
          left: horizontal.start,
          top: vertical.start,
          width: horizontal.length,
          height: vertical.length
        }
      }, `${region.x}:${region.y}:${region.width}:${region.height}`);
    })
  });
}

// src/components/image-viewer/ImageSwipeDivider.tsx
import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { ChevronsLeftRightIcon } from "lucide-react";
import { jsx as jsx14, jsxs as jsxs11 } from "react/jsx-runtime";
function ImageSwipeDivider({
  value,
  onValueChange,
  beforeLabel,
  afterLabel
}) {
  return /* @__PURE__ */ jsx14(DirectionProvider, {
    direction: "ltr",
    children: /* @__PURE__ */ jsx14(SliderPrimitive.Root, {
      dir: "ltr",
      "data-slot": "image-swipe-divider",
      value,
      onValueChange,
      min: 0,
      max: 100,
      step: 1,
      largeStep: 10,
      className: "pointer-events-none absolute inset-0",
      children: /* @__PURE__ */ jsx14(SliderPrimitive.Control, {
        className: "pointer-events-none absolute inset-0",
        children: /* @__PURE__ */ jsxs11(SliderPrimitive.Thumb, {
          "data-slot": "image-swipe-divider-handle",
          getAriaLabel: () => "Swipe divider",
          getAriaValueText: (_formatted, current) => `${beforeLabel} ${current}%, ${afterLabel} ${100 - current}%`,
          className: "group/divider pointer-events-auto flex h-full w-6 cursor-ew-resize touch-none flex-col items-center justify-center select-none",
          children: [
            /* @__PURE__ */ jsx14("span", {
              "aria-hidden": "true",
              className: "absolute inset-y-0 start-1/2 w-0.5 -translate-x-1/2 bg-foreground ring-1 ring-background"
            }),
            /* @__PURE__ */ jsx14("span", {
              "aria-hidden": "true",
              className: "relative flex h-8 w-5 items-center justify-center rounded-sm border border-border bg-background text-foreground shadow-frame group-has-[:focus-visible]/divider:border-focus group-has-[:focus-visible]/divider:ring-(length:--focus-extra) group-has-[:focus-visible]/divider:ring-focus group-data-dragging/divider:border-ring",
              children: /* @__PURE__ */ jsx14(ChevronsLeftRightIcon, {
                className: "size-3.5"
              })
            })
          ]
        })
      })
    })
  });
}

// src/components/image-viewer/hooks/useImageDifferences.ts
import { useEffect as useEffect3, useRef as useRef7, useState as useState8 } from "react";

// src/components/image-viewer/computeImageDiff.ts
var DEFAULT_THRESHOLD = 32;
var DEFAULT_CELL_SIZE = 16;
var DEFAULT_MIN_CHANGED_PIXELS = 2;
function getPixelDelta(before, after, offset) {
  const beforeAlpha = before[offset + 3];
  const afterAlpha = after[offset + 3];
  return Math.max(Math.abs(beforeAlpha - afterAlpha), Math.abs(before[offset] * beforeAlpha - after[offset] * afterAlpha) / 255, Math.abs(before[offset + 1] * beforeAlpha - after[offset + 1] * afterAlpha) / 255, Math.abs(before[offset + 2] * beforeAlpha - after[offset + 2] * afterAlpha) / 255);
}
function collectRegions(cells, counts, bounds, columns, rows) {
  const visited = new Uint8Array(cells.length);
  const regions = [];
  const stack = [];
  for (let start = 0;start < cells.length; start++) {
    if (!cells[start] || visited[start])
      continue;
    visited[start] = 1;
    stack.push(start);
    let left = Number.POSITIVE_INFINITY;
    let top = Number.POSITIVE_INFINITY;
    let right = Number.NEGATIVE_INFINITY;
    let bottom = Number.NEGATIVE_INFINITY;
    let changedPixels = 0;
    for (let cell = stack.pop();cell !== undefined; cell = stack.pop()) {
      left = Math.min(left, bounds[cell * 4]);
      top = Math.min(top, bounds[cell * 4 + 1]);
      right = Math.max(right, bounds[cell * 4 + 2]);
      bottom = Math.max(bottom, bounds[cell * 4 + 3]);
      changedPixels += counts[cell];
      const column = cell % columns;
      const row = (cell - column) / columns;
      for (let neighborRow = Math.max(0, row - 1);neighborRow <= Math.min(rows - 1, row + 1); neighborRow++) {
        for (let neighborColumn = Math.max(0, column - 1);neighborColumn <= Math.min(columns - 1, column + 1); neighborColumn++) {
          const neighbor = neighborRow * columns + neighborColumn;
          if (cells[neighbor] && !visited[neighbor]) {
            visited[neighbor] = 1;
            stack.push(neighbor);
          }
        }
      }
    }
    regions.push({ x: left, y: top, width: right - left + 1, height: bottom - top + 1, changedPixels });
  }
  return regions.sort((first, second) => first.y - second.y || first.x - second.x);
}
function createImageDiffAccumulator(width, height, {
  threshold = DEFAULT_THRESHOLD,
  cellSize = DEFAULT_CELL_SIZE,
  minChangedPixels = DEFAULT_MIN_CHANGED_PIXELS
} = {}) {
  const size = Math.max(1, Math.floor(cellSize));
  const columns = Math.ceil(width / size);
  const rows = Math.ceil(height / size);
  const counts = new Uint32Array(columns * rows);
  const bounds = new Int32Array(columns * rows * 4);
  for (let cell = 0;cell < counts.length; cell++) {
    bounds[cell * 4] = width;
    bounds[cell * 4 + 1] = height;
    bounds[cell * 4 + 2] = -1;
    bounds[cell * 4 + 3] = -1;
  }
  return {
    addRows(before, after, startY, rowCount) {
      for (let row = 0;row < rowCount; row++) {
        const y = startY + row;
        const cellRowStart = Math.floor(y / size) * columns;
        let offset = row * width * 4;
        for (let x = 0;x < width; x++, offset += 4) {
          if (getPixelDelta(before, after, offset) <= threshold)
            continue;
          const cell = cellRowStart + Math.floor(x / size);
          counts[cell]++;
          const boundsOffset = cell * 4;
          if (x < bounds[boundsOffset])
            bounds[boundsOffset] = x;
          if (y < bounds[boundsOffset + 1])
            bounds[boundsOffset + 1] = y;
          if (x > bounds[boundsOffset + 2])
            bounds[boundsOffset + 2] = x;
          if (y > bounds[boundsOffset + 3])
            bounds[boundsOffset + 3] = y;
        }
      }
    },
    finish() {
      const cells = new Uint8Array(counts.length);
      for (let cell = 0;cell < counts.length; cell++) {
        if (counts[cell] >= Math.max(1, minChangedPixels))
          cells[cell] = 1;
      }
      const regions = collectRegions(cells, counts, bounds, columns, rows);
      const changedPixels = regions.reduce((total, region) => total + region.changedPixels, 0);
      return { width, height, cellSize: size, columns, rows, cells, regions, changedPixels };
    }
  };
}
function computeImageDiff(before, after, options) {
  if (before.width !== after.width || before.height !== after.height) {
    throw new RangeError(`Cannot compare ${before.width}×${before.height} pixels with ${after.width}×${after.height} pixels.`);
  }
  const length = before.width * before.height * 4;
  if (before.data.length < length || after.data.length < length) {
    throw new RangeError(`Expected ${length} RGBA values for a ${before.width}×${before.height} image.`);
  }
  const accumulator = createImageDiffAccumulator(after.width, after.height, options);
  accumulator.addRows(before.data, after.data, 0, after.height);
  return accumulator.finish();
}

// src/components/image-viewer/getContainedRect.ts
function getContainedRect(source, frame) {
  if (source.width <= 0 || source.height <= 0)
    return { x: frame.width / 2, y: frame.height / 2, width: 0, height: 0 };
  const scale = Math.min(frame.width / source.width, frame.height / source.height);
  const width = source.width * scale;
  const height = source.height * scale;
  return { x: (frame.width - width) / 2, y: (frame.height - height) / 2, width, height };
}

// src/components/image-viewer/measureImageDifferences.ts
var DEFAULT_SLICE_BUDGET = 8;
var BAND_HEIGHT = 32;
function yieldToMain() {
  if (typeof scheduler !== "undefined" && typeof scheduler.yield === "function")
    return scheduler.yield();
  return new Promise((resolve) => setTimeout(resolve, 0));
}
function createReadableContext(image, width, height) {
  const canvas = image.ownerDocument.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context)
    throw new Error("Canvas 2D drawing is unavailable.");
  return context;
}
function isDOMException(error, name) {
  return error instanceof DOMException && error.name === name;
}
function describeImageReadError(error) {
  if (isDOMException(error, "AbortError"))
    return;
  if (isDOMException(error, "SecurityError")) {
    return "Pixels cannot be read: an image comes from another origin without CORS access.";
  }
  if (isDOMException(error, "EncodingError"))
    return "Pixels cannot be read: an image could not be decoded.";
  return "Pixels cannot be read in this browser.";
}
async function getImageReadFailure(image) {
  try {
    await image.decode();
    const context = createReadableContext(image, 1, 1);
    context.drawImage(image, 0, 0, 1, 1);
    context.getImageData(0, 0, 1, 1);
    return;
  } catch (error) {
    return describeImageReadError(error);
  }
}
async function measureImageDifferences(before, after, {
  signal,
  sliceBudget = DEFAULT_SLICE_BUDGET,
  yieldToMain: yieldTask = yieldToMain,
  now = () => performance.now(),
  ...options
} = {}) {
  await Promise.all([before.decode(), after.decode()]);
  signal?.throwIfAborted();
  const width = after.naturalWidth;
  const height = after.naturalHeight;
  const beforeContext = createReadableContext(after, width, height);
  const afterContext = createReadableContext(after, width, height);
  const placement = getContainedRect({ width: before.naturalWidth, height: before.naturalHeight }, { width, height });
  beforeContext.drawImage(before, placement.x, placement.y, placement.width, placement.height);
  await yieldTask();
  signal?.throwIfAborted();
  afterContext.drawImage(after, 0, 0, width, height);
  await yieldTask();
  signal?.throwIfAborted();
  const accumulator = createImageDiffAccumulator(width, height, options);
  let sliceStart = now();
  for (let y = 0;y < height; y += BAND_HEIGHT) {
    const rowCount = Math.min(BAND_HEIGHT, height - y);
    accumulator.addRows(beforeContext.getImageData(0, y, width, rowCount).data, afterContext.getImageData(0, y, width, rowCount).data, y, rowCount);
    if (now() - sliceStart >= sliceBudget) {
      await yieldTask();
      signal?.throwIfAborted();
      sliceStart = now();
    }
  }
  return accumulator.finish();
}

// src/components/image-viewer/hooks/useImageDifferences.ts
function withEntry(entries, key, state) {
  const next = new Map(entries);
  if (state)
    next.set(key, state);
  else
    next.delete(key);
  return next;
}
function useImageDifferences({
  pairKey,
  enabled,
  loaded,
  loadFailure,
  beforeRef,
  afterRef
}) {
  const [entries, setEntries] = useState8(() => new Map);
  const startedRef = useRef7(new Set);
  const controllerRef = useRef7(undefined);
  useEffect3(() => () => controllerRef.current?.abort(), [pairKey]);
  useEffect3(() => {
    const before = beforeRef.current;
    const after = afterRef.current;
    if (!loaded || !before || !after)
      return;
    let isCurrent = true;
    Promise.all([getImageReadFailure(before), getImageReadFailure(after)]).then((failures) => {
      const reason = failures.find((failure) => failure !== undefined);
      if (isCurrent && reason)
        setEntries((current) => withEntry(current, pairKey, { status: "unavailable", reason }));
    });
    return () => {
      isCurrent = false;
    };
  }, [afterRef, beforeRef, loaded, pairKey]);
  useEffect3(() => {
    const before = beforeRef.current;
    const after = afterRef.current;
    if (!enabled || !loaded || !before || !after || startedRef.current.has(pairKey))
      return;
    const controller = new AbortController;
    controllerRef.current = controller;
    startedRef.current.add(pairKey);
    setEntries((current) => withEntry(current, pairKey, { status: "measuring" }));
    measureImageDifferences(before, after, { signal: controller.signal }).then((diff) => setEntries((current) => withEntry(current, pairKey, { status: "ready", diff })), (error) => {
      const reason = describeImageReadError(error);
      if (!reason)
        startedRef.current.delete(pairKey);
      setEntries((current) => withEntry(current, pairKey, reason ? { status: "unavailable", reason } : undefined));
    });
  }, [afterRef, beforeRef, enabled, loaded, pairKey]);
  if (loadFailure)
    return { status: "unavailable", reason: loadFailure };
  return entries.get(pairKey) ?? { status: "idle" };
}

// src/components/image-viewer/ImageComparison.tsx
import { jsx as jsx15, jsxs as jsxs12, Fragment as Fragment2 } from "react/jsx-runtime";
function ComparisonPane({ header, children }) {
  return /* @__PURE__ */ jsxs12("div", {
    "data-slot": "image-comparison-pane",
    "data-scroll": "none",
    className: "flex min-h-0 min-w-0 flex-1 flex-col",
    children: [
      header && /* @__PURE__ */ jsx15("div", {
        "data-slot": "image-comparison-pane-header",
        className: "flex h-control shrink-0 items-center justify-between gap-2 px-2 text-xs font-medium text-muted-foreground",
        children: header
      }),
      children
    ]
  });
}
function getRegionCenter(region, diff) {
  return {
    x: diff.width > 0 ? (region.x + region.width / 2) / diff.width : 0.5,
    y: diff.height > 0 ? (region.y + region.height / 2) / diff.height : 0.5
  };
}
function ImageComparison({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  mode: modeProp,
  defaultMode = "toggle",
  onModeChange,
  side: sideProp,
  defaultSide = "after",
  onSideChange,
  orientation: orientationProp,
  defaultOrientation,
  onOrientationChange,
  zoom: zoomProp,
  defaultZoom = "fit",
  onZoomChange,
  showDifferences: showDifferencesProp,
  defaultShowDifferences = false,
  onShowDifferencesChange,
  showToolbar = true,
  showZoomControl = false,
  toolbar,
  beforeOverlay,
  afterOverlay,
  stageOverlay,
  onCommentDifference,
  onSwipePositionChange,
  onStageKeyDown,
  stageKeyShortcuts,
  label = "Image comparison",
  density
}) {
  const [mode, setModeState] = useControlled4({
    controlled: modeProp,
    default: defaultMode,
    name: "ImageComparison",
    state: "mode"
  });
  const [side, setSideState] = useControlled4({
    controlled: sideProp,
    default: defaultSide,
    name: "ImageComparison",
    state: "side"
  });
  const [chosenOrientation, setOrientationState] = useControlled4({
    controlled: orientationProp,
    default: defaultOrientation,
    name: "ImageComparison",
    state: "orientation"
  });
  const [zoom, setZoomState] = useControlled4({
    controlled: zoomProp,
    default: defaultZoom,
    name: "ImageComparison",
    state: "zoom"
  });
  const [showDifferences, setShowDifferencesState] = useControlled4({
    controlled: showDifferencesProp,
    default: defaultShowDifferences,
    name: "ImageComparison",
    state: "showDifferences"
  });
  const pairKey = `${before.src}
${after.src}`;
  const [isPeeking, setIsPeeking] = useState9(false);
  const [position, setPosition] = useState9(50);
  const [activeRegionIndex, setActiveRegionIndex] = useState9(0);
  const [changeAnnouncement, setChangeAnnouncement] = useState9("");
  const [lastPairKey, setLastPairKey] = useState9(pairKey);
  const [lastShowDifferences, setLastShowDifferences] = useState9(showDifferences);
  if (lastPairKey !== pairKey || lastShowDifferences !== showDifferences) {
    setLastPairKey(pairKey);
    setLastShowDifferences(showDifferences);
    setActiveRegionIndex(0);
    setChangeAnnouncement("");
  }
  const [beforeImage, beforeHandlers] = useImageLoad(before.src);
  const [afterImage, afterHandlers] = useImageLoad(after.src);
  const beforeRef = useRef8(null);
  const afterRef = useRef8(null);
  const stageRef = useRef8(null);
  const singleViewportRef = useRef8(null);
  const beforeViewportRef = useRef8(null);
  const afterViewportRef = useRef8(null);
  const [singleViewportElement, setSingleViewportElement] = useState9(null);
  const [afterViewportElement, setAfterViewportElement] = useState9(null);
  const mergedSingleViewportRef = useMergedRefs4(singleViewportRef, setSingleViewportElement);
  const mergedAfterViewportRef = useMergedRefs4(afterViewportRef, setAfterViewportElement);
  const expectedScrollRef = useRef8(new WeakMap);
  const center = useRef8({ x: 0.5, y: 0.5 });
  const stageSize = useElementSize(stageRef);
  const activeViewportSize = useElementSize(mode === "side-by-side" ? afterViewportElement : singleViewportElement);
  const zoomScales = afterImage.size && activeViewportSize ? getImageZoomScales(afterImage.size, activeViewportSize) : undefined;
  const zoomScale = zoomScales ? resolveImageZoomScale(zoom, zoomScales) : undefined;
  const autoOrientation = stageSize && stageSize.height > stageSize.width ? "vertical" : "horizontal";
  const orientation = chosenOrientation ?? autoOrientation;
  const failedLabel = afterImage.status === "error" ? afterLabel : beforeImage.status === "error" ? beforeLabel : undefined;
  const differences = useImageDifferences({
    pairKey,
    enabled: showDifferences,
    loaded: beforeImage.status === "loaded" && afterImage.status === "loaded",
    loadFailure: failedLabel ? `Pixels cannot be read: the ${failedLabel} image could not be loaded.` : undefined,
    beforeRef,
    afterRef
  });
  const regions = showDifferences && differences.status === "ready" ? differences.diff.regions : [];
  const clampedActiveIndex = regions.length > 0 ? Math.min(activeRegionIndex, regions.length - 1) : 0;
  const shownSide = mode !== "toggle" ? "after" : isPeeking ? side === "before" ? "after" : "before" : side;
  const isShowingBefore = shownSide === "before";
  const diffOverlay = showDifferences && differences.status === "ready" ? /* @__PURE__ */ jsx15(ImageDifferenceOverlay, {
    diff: differences.diff,
    activeIndex: clampedActiveIndex
  }) : null;
  const activeRegion = regions[clampedActiveIndex];
  const handleCommentActiveDifference = onCommentDifference && showDifferences && differences.status === "ready" && activeRegion ? () => onCommentDifference(activeRegion, clampedActiveIndex, differences.diff) : undefined;
  const fallback = failedLabel ? /* @__PURE__ */ jsxs12("p", {
    "data-slot": "image-comparison-error",
    className: "m-auto p-panel text-center text-sm text-muted-foreground",
    children: [
      "The ",
      failedLabel,
      " image could not be loaded."
    ]
  }) : undefined;
  function setMode(next) {
    setModeState(next);
    onModeChange?.(next);
  }
  function setSide(next) {
    setSideState(next);
    onSideChange?.(next);
  }
  function setOrientation(next) {
    setOrientationState(next);
    onOrientationChange?.(next);
  }
  function scrollViewportToPoint(viewport, point) {
    if (!viewport)
      return;
    const stageElement = viewport.querySelector("[data-slot=image-stage]");
    if (!stageElement || stageElement.offsetWidth <= 0 || stageElement.offsetHeight <= 0)
      return;
    const maxLeft = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    const maxTop = Math.max(0, viewport.scrollHeight - viewport.clientHeight);
    const left = Math.round(Math.min(maxLeft, Math.max(0, point.x * stageElement.offsetWidth - viewport.clientWidth / 2)));
    const top = Math.round(Math.min(maxTop, Math.max(0, point.y * stageElement.offsetHeight - viewport.clientHeight / 2)));
    expectedScrollRef.current.set(viewport, { left, top });
    viewport.scrollTo({ left, top, behavior: "instant" });
  }
  function scrollAllViewportsToPoint(point) {
    scrollViewportToPoint(singleViewportRef.current, point);
    scrollViewportToPoint(beforeViewportRef.current, point);
    scrollViewportToPoint(afterViewportRef.current, point);
  }
  function stepChange(delta) {
    if (differences.status !== "ready" || differences.diff.regions.length === 0)
      return;
    const count = differences.diff.regions.length;
    const next = (clampedActiveIndex + delta + count) % count;
    const region = differences.diff.regions[next];
    if (!region)
      return;
    const point = getRegionCenter(region, differences.diff);
    center.current = point;
    setActiveRegionIndex(next);
    setChangeAnnouncement(`Change ${next + 1} of ${count}`);
    scrollAllViewportsToPoint(point);
  }
  function setZoom(next) {
    if (next === 1 && showDifferences && differences.status === "ready" && differences.diff.regions.length > 0) {
      const first = differences.diff.regions[0];
      if (first) {
        const point = getRegionCenter(first, differences.diff);
        center.current = point;
        setActiveRegionIndex(0);
        if (zoom === 1)
          scrollAllViewportsToPoint(point);
      }
    }
    setZoomState(next);
    onZoomChange?.(next);
  }
  function setShowDifferences(next) {
    setShowDifferencesState(next);
    onShowDifferencesChange?.(next);
  }
  function handlePositionChange(next) {
    setPosition(next);
    onSwipePositionChange?.(next);
  }
  function handleStageKey(event, activeSide) {
    onStageKeyDown?.(event, activeSide);
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey)
      return;
    const key = event.key.toLowerCase();
    if (key === "n" && regions.length > 0) {
      event.preventDefault();
      stepChange(event.shiftKey ? -1 : 1);
      return;
    }
    if (mode === "toggle" && !event.shiftKey && (key === "b" || key === "a")) {
      event.preventDefault();
      setSide(key === "b" ? "before" : "after");
    }
  }
  function syncScroll(source, target) {
    const expected = expectedScrollRef.current.get(source);
    expectedScrollRef.current.delete(source);
    if (!target || expected?.left === source.scrollLeft && expected.top === source.scrollTop)
      return;
    const previous = { left: target.scrollLeft, top: target.scrollTop };
    target.scrollLeft = source.scrollLeft;
    target.scrollTop = source.scrollTop;
    if (target.scrollLeft !== previous.left || target.scrollTop !== previous.top) {
      expectedScrollRef.current.set(target, { left: target.scrollLeft, top: target.scrollTop });
    }
  }
  function renderAfterImage(className) {
    return /* @__PURE__ */ jsx15("img", {
      ref: afterRef,
      src: after.src,
      alt: after.alt,
      crossOrigin: after.crossOrigin,
      draggable: false,
      "data-slot": "image-comparison-after",
      className: cn2("absolute inset-0 size-full bg-background outline-1 -outline-offset-1 outline-media-edge select-none", className),
      onLoad: afterHandlers.onLoad,
      onError: afterHandlers.onError
    });
  }
  function renderBeforeImage(className, style) {
    return /* @__PURE__ */ jsx15("img", {
      ref: beforeRef,
      src: before.src,
      alt: before.alt,
      crossOrigin: before.crossOrigin,
      draggable: false,
      "data-slot": "image-comparison-before",
      className: cn2("absolute inset-0 size-full bg-background object-contain outline-1 -outline-offset-1 outline-media-edge select-none", className),
      style,
      onLoad: beforeHandlers.onLoad,
      onError: beforeHandlers.onError
    });
  }
  const sharedStageKeys = [regions.length > 0 ? "N Shift+N" : undefined, stageKeyShortcuts].filter(Boolean).join(" ");
  const toggleStageKeys = ["B A", sharedStageKeys].filter(Boolean).join(" ");
  let content;
  if (mode === "side-by-side") {
    content = /* @__PURE__ */ jsxs12("div", {
      "data-slot": "image-comparison-panes",
      className: cn2("flex min-h-0 min-w-0 flex-1", orientation === "vertical" ? "flex-col" : "flex-row"),
      children: [
        /* @__PURE__ */ jsx15(ComparisonPane, {
          header: /* @__PURE__ */ jsx15("span", {
            children: beforeLabel
          }),
          children: /* @__PURE__ */ jsxs12(ImageViewport, {
            label: beforeLabel,
            zoom,
            naturalSize: afterImage.size,
            center,
            onZoomChange: setZoom,
            fallback,
            viewportRef: beforeViewportRef,
            onViewportScroll: (viewport) => syncScroll(viewport, afterViewportRef.current),
            onStageKeyDown: (event) => handleStageKey(event, "before"),
            stageKeyShortcuts: sharedStageKeys || undefined,
            children: [
              renderBeforeImage(),
              beforeOverlay,
              diffOverlay
            ]
          })
        }),
        /* @__PURE__ */ jsx15(Separator2, {
          orientation: orientation === "vertical" ? "horizontal" : "vertical"
        }),
        /* @__PURE__ */ jsx15(ComparisonPane, {
          header: /* @__PURE__ */ jsx15("span", {
            children: afterLabel
          }),
          children: /* @__PURE__ */ jsxs12(ImageViewport, {
            label: afterLabel,
            zoom,
            naturalSize: afterImage.size,
            center,
            onZoomChange: setZoom,
            fallback,
            viewportRef: mergedAfterViewportRef,
            onViewportScroll: (viewport) => syncScroll(viewport, beforeViewportRef.current),
            onStageKeyDown: (event) => handleStageKey(event, "after"),
            stageKeyShortcuts: sharedStageKeys || undefined,
            children: [
              renderAfterImage(),
              afterOverlay,
              diffOverlay
            ]
          })
        })
      ]
    });
  } else if (mode === "swipe") {
    const hasFittedImage = zoom === "fit" && afterImage.size !== undefined && !fallback;
    const swipeLabels = /* @__PURE__ */ jsxs12(Fragment2, {
      children: [
        /* @__PURE__ */ jsx15("span", {
          children: beforeLabel
        }),
        /* @__PURE__ */ jsx15("span", {
          children: afterLabel
        })
      ]
    });
    content = /* @__PURE__ */ jsx15(ComparisonPane, {
      header: hasFittedImage ? null : swipeLabels,
      children: /* @__PURE__ */ jsxs12(ImageViewport, {
        label: `${beforeLabel} and ${afterLabel}`,
        zoom,
        naturalSize: afterImage.size,
        center,
        onZoomChange: setZoom,
        fallback,
        viewportRef: mergedSingleViewportRef,
        onStageKeyDown: (event) => handleStageKey(event, position > 50 ? "before" : "after"),
        stageKeyShortcuts: sharedStageKeys || undefined,
        children: [
          renderAfterImage(),
          renderBeforeImage(undefined, { clipPath: `inset(0 ${100 - position}% 0 0)` }),
          hasFittedImage && /* @__PURE__ */ jsx15("div", {
            dir: "ltr",
            className: "pointer-events-none absolute inset-x-2 top-2 flex justify-between gap-2 text-xs font-medium [&>span]:min-w-0 [&>span]:truncate [&>span]:rounded-sm [&>span]:border [&>span]:border-frame-edge [&>span]:bg-card [&>span]:px-1.5 [&>span]:py-0.5 [&>span]:text-card-foreground",
            children: swipeLabels
          }),
          beforeOverlay,
          afterOverlay,
          diffOverlay,
          /* @__PURE__ */ jsx15(ImageSwipeDivider, {
            value: position,
            onValueChange: handlePositionChange,
            beforeLabel,
            afterLabel
          }),
          stageOverlay
        ]
      })
    });
  } else {
    const showingLabel = isShowingBefore ? beforeLabel : afterLabel;
    content = /* @__PURE__ */ jsx15(ComparisonPane, {
      header: /* @__PURE__ */ jsxs12("span", {
        "data-slot": "image-comparison-showing",
        "aria-live": "polite",
        children: [
          "Showing ",
          showingLabel
        ]
      }),
      children: /* @__PURE__ */ jsxs12(ImageViewport, {
        label: showingLabel,
        zoom,
        naturalSize: afterImage.size,
        center,
        onZoomChange: setZoom,
        fallback,
        viewportRef: mergedSingleViewportRef,
        onStageKeyDown: (event) => handleStageKey(event, shownSide),
        stageKeyShortcuts: toggleStageKeys,
        children: [
          renderAfterImage(isShowingBefore ? "invisible" : undefined),
          renderBeforeImage(isShowingBefore ? undefined : "invisible"),
          beforeOverlay,
          afterOverlay,
          diffOverlay,
          stageOverlay
        ]
      })
    });
  }
  return /* @__PURE__ */ jsxs12("div", {
    role: "group",
    "aria-label": label,
    "data-slot": "image-comparison",
    "data-scroll": "none",
    "data-density": density,
    "data-mode": mode,
    "data-orientation": orientation,
    "data-zoom": zoom,
    "data-showing": isShowingBefore ? "before" : "after",
    className: "@container flex size-full min-h-0 min-w-0 flex-1 flex-col",
    children: [
      showToolbar && /* @__PURE__ */ jsx15(ImageComparisonToolbar, {
        mode,
        onModeChange: setMode,
        side,
        onSideChange: setSide,
        orientation,
        onOrientationChange: setOrientation,
        zoom,
        onZoomChange: setZoom,
        showZoomControl,
        zoomScale,
        zoomScales,
        showDifferences,
        onShowDifferencesChange: setShowDifferences,
        differences,
        activeRegionIndex: clampedActiveIndex,
        onStepChange: stepChange,
        onCommentActiveDifference: handleCommentActiveDifference,
        onPeekChange: setIsPeeking,
        beforeLabel,
        afterLabel,
        beforeSize: beforeImage.size,
        afterSize: afterImage.size,
        toolbar,
        density
      }),
      /* @__PURE__ */ jsx15("div", {
        ref: stageRef,
        "data-slot": "image-comparison-stage",
        "data-scroll": "none",
        className: "flex min-h-0 min-w-0 flex-1",
        children: content
      }),
      /* @__PURE__ */ jsx15("p", {
        role: "status",
        "data-slot": "image-comparison-change-announcement",
        className: "sr-only",
        children: changeAnnouncement
      })
    ]
  });
}
export {
  DiagramSurface,
  DiagramViewer,
  FramedImage2 as FramedImage,
  IMAGE_REGION_STEP,
  IMAGE_ZOOM_STEPS,
  ImageComparison,
  ImageGallery,
  ImageRegionFields,
  ImageRegionMarker,
  ImageRegionMarkerBadge,
  ImageRegionSelect,
  ImageSwipeDivider,
  ImageViewer,
  ImageZoomControl,
  ImageZoomToggle,
  MAX_IMAGE_ZOOM,
  MIN_IMAGE_REGION_SIZE,
  MediaShell,
  applyImageRegionKey,
  clampImageRegion,
  computeImageDiff,
  formatImageRegion,
  formatImageZoom,
  getDiagramSvgSize,
  getImageRegionFromCorners,
  getImageZoomScales,
  getMermaidThemeConfig,
  getNextImageZoom,
  getNormalizedImagePoint,
  getOpeningImageZoom,
  getPreviousImageZoom,
  placeImageRegion,
  prepareDiagramSvg,
  resolveCssColorToHex,
  resolveImageZoomScale,
  useMermaidTheme
};
