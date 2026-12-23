import {
  useAnalytics2
} from "../../chunk-7ny0vyek.js";
import {
  useAnalyticsEnabled
} from "../../chunk-8ssktt4b.js";
import {
  cn2
} from "../../chunk-hfz4zr92.js";

// src/components/image-crop/ImageCrop.tsx
import { ReactCrop } from "react-image-crop";
import { useLayoutEffect, useRef } from "react";
import {
  centerCrop,
  makeAspectCrop,
  convertToPixelCrop,
  convertToPercentCrop,
  cropToCanvas,
  cropToImg
} from "react-image-crop";
import { jsx } from "react/jsx-runtime";
function ImageCrop({ analytics, className, density, ...props }) {
  const enabled = useAnalyticsEnabled(analytics);
  const dirty = useRef(false);
  const track = useAnalytics2("ImageCrop", analytics);
  useLayoutEffect(() => {
    dirty.current = false;
  }, [enabled]);
  const onChange = (...args) => {
    props.onChange(...args);
    dirty.current = enabled;
  };
  const onComplete = (...args) => {
    props.onComplete?.(...args);
    const changed = dirty.current;
    dirty.current = false;
    if (changed)
      track({ name: "ui.commit" });
  };
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-scroll": "none",
    className: "max-w-full rounded-sm border border-border bg-card p-2",
    children: /* @__PURE__ */ jsx(ReactCrop, {
      ...props,
      onChange,
      onComplete,
      className: cn2("max-w-full [&_.ReactCrop__drag-handle]:border-foreground [&_.ReactCrop__drag-handle]:bg-background", className)
    })
  });
}
export {
  ImageCrop,
  centerCrop,
  convertToPercentCrop,
  convertToPixelCrop,
  cropToCanvas,
  cropToImg,
  makeAspectCrop
};
