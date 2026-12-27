import {
  useAnalytics2
} from "../../chunk-r4m2rwnx.js";
import {
  useAnalyticsEnabled
} from "../../chunk-sngtcwn2.js";
import {
  cn2
} from "../../chunk-sz57pn6b.js";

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
      className: cn2("block w-fit max-w-full [--rc-border-color:var(--foreground)] [--rc-drag-handle-bg-colour:var(--background)] [--rc-focus-color:var(--ring)] [&_[class*=drag-handle]]:rounded-mark", "[&_[class*=crop-selection]:focus-visible]:outline-1! [&_[class*=crop-selection]:focus-visible]:-outline-offset-1! [&_[class*=crop-selection]:focus-visible]:outline-white! [&_[class*=crop-selection]:focus-visible]:shadow-[0_0_0_1px_black]", className)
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
