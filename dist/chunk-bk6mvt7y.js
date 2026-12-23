import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Button2
} from "./chunk-4je1rgy2.js";
import {
  ShimmerLabel2
} from "./chunk-2h77j0vd.js";
import {
  paper
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/ImageGeneration.tsx
import { useState } from "react";
import { RefreshCwIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ImageGeneration2({
  prompt,
  generating,
  image,
  imageAlt = prompt,
  onRegenerate,
  ...props
}) {
  const [dimensions, setDimensions] = useState(null);
  const currentDimensions = dimensions?.source === image ? dimensions : null;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ImageGeneration",
    "data-slot": "image-generation",
    className: "flex w-52 flex-col gap-2",
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: cn2(paper, "relative flex aspect-square items-center justify-center overflow-hidden rounded-md"),
        children: [
          generating ? /* @__PURE__ */ jsx(ShimmerLabel2, {
            role: "status",
            children: "Generating image"
          }) : image ? /* @__PURE__ */ jsx("img", {
            src: image,
            alt: imageAlt,
            className: "size-full object-cover",
            onLoad: (event) => setDimensions({
              source: image,
              width: event.currentTarget.naturalWidth,
              height: event.currentTarget.naturalHeight
            })
          }) : /* @__PURE__ */ jsx("span", {
            className: "text-muted-foreground text-sm",
            children: "No image available"
          }),
          !generating && currentDimensions ? /* @__PURE__ */ jsxs("span", {
            className: "absolute end-1.5 bottom-1.5 rounded-sm bg-background px-1 text-sm text-muted-foreground",
            children: [
              currentDimensions.width,
              " × ",
              currentDimensions.height
            ]
          }) : null
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-2",
        children: [
          /* @__PURE__ */ jsx("p", {
            className: "min-w-0 flex-1 truncate text-sm text-muted-foreground",
            children: prompt
          }),
          onRegenerate ? /* @__PURE__ */ jsx(Button2, {
            variant: "ghost",
            "aria-label": "Regenerate image",
            disabled: generating,
            onClick: onRegenerate,
            size: "icon",
            children: /* @__PURE__ */ jsx(RefreshCwIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            })
          }) : null
        ]
      })
    ]
  });
}

export { ImageGeneration2 };
