import {
  useElementSize
} from "./chunk-fecmzpgx.js";
import {
  getImageZoomScales2,
  resolveImageZoomScale2,
  getOpeningImageZoom2,
  ImageViewport,
  ImageZoomControl2
} from "./chunk-6fxc7xtt.js";

// src/components/image-viewer/ImageViewer.tsx
import { useControlled } from "@base-ui/utils/useControlled";
import { useIsoLayoutEffect } from "@base-ui/utils/useIsoLayoutEffect";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import {
  useRef,
  useState as useState2
} from "react";

// src/components/image-viewer/hooks/useImageLoad.ts
import { useState } from "react";
function useImageLoad(src) {
  const [state, setState] = useState({ src, status: "loading" });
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
import { jsx, jsxs } from "react/jsx-runtime";
function ImageViewer2({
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
  const center = useRef({ x: 0.5, y: 0.5 });
  const viewportRef = useRef(null);
  const mergedStageRef = useMergedRefs(viewportRef, stageRef);
  const viewportSize = useElementSize(viewportRef);
  const [image, imageHandlers] = useImageLoad(src);
  const [openingZoom, setOpeningZoom] = useState2();
  const naturalSize = image.size;
  const scales = naturalSize && viewportSize ? getImageZoomScales2(naturalSize, viewportSize) : undefined;
  useIsoLayoutEffect(() => {
    if (zoom !== undefined || openingZoom !== undefined || !naturalSize || !viewportSize)
      return;
    const opening = getOpeningImageZoom2(naturalSize, viewportSize, openingWidth);
    const stageHeight = naturalSize.height * resolveImageZoomScale2(opening, getImageZoomScales2(naturalSize, viewportSize));
    if (stageHeight > viewportSize.height)
      center.current = { x: 0.5, y: viewportSize.height / 2 / stageHeight };
    setOpeningZoom(opening);
  }, [naturalSize, openingWidth, openingZoom, viewportSize, zoom]);
  const shownZoom = zoom ?? openingZoom ?? "fit";
  const scale = scales ? resolveImageZoomScale2(shownZoom, scales) : undefined;
  function setZoom(next) {
    setZoomState(next);
    setOpeningZoom(next);
    onZoomChange?.(next);
  }
  return /* @__PURE__ */ jsxs("div", {
    "data-slot": "image-viewer",
    "data-scroll": "none",
    "data-density": density,
    "data-zoom": shownZoom,
    "data-status": image.status,
    className: "flex size-full min-h-0 min-w-0 flex-1 flex-col gap-2",
    children: [
      (showZoomControl || toolbar !== undefined) && /* @__PURE__ */ jsxs("div", {
        "data-slot": "image-viewer-toolbar",
        className: "flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2 *:shrink-0",
        children: [
          showZoomControl && /* @__PURE__ */ jsx(ImageZoomControl2, {
            zoom: shownZoom,
            scale,
            scales,
            onZoomChange: setZoom,
            density
          }),
          toolbar
        ]
      }),
      /* @__PURE__ */ jsxs(ImageViewport, {
        label: label ?? alt,
        zoom: shownZoom,
        naturalSize,
        center,
        viewportRef: mergedStageRef,
        onZoomChange: setZoom,
        onStageKeyDown,
        stageKeyShortcuts,
        fallback: image.status === "error" ? /* @__PURE__ */ jsx("p", {
          "data-slot": "image-viewer-error",
          className: "m-auto p-panel text-center text-sm text-muted-foreground",
          children: "Image could not be loaded."
        }) : undefined,
        children: [
          /* @__PURE__ */ jsx("img", {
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
          overlay !== undefined && /* @__PURE__ */ jsx("div", {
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

export { useImageLoad, ImageViewer2 };
