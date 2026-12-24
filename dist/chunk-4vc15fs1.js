import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-j96rq7kq.js";
import {
  ShimmerLabel2
} from "./chunk-xkx7f1vk.js";
import {
  paper,
  field,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/WebPreview.tsx
import { ExternalLinkIcon, RotateCwIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function WebPreview2({
  origin,
  loading,
  children,
  onReload,
  onOpenExternal,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "WebPreview",
    "data-slot": "web-preview",
    className: cn2(cn2(paper, "flex w-full max-w-md flex-col overflow-hidden rounded-md"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-control-gap px-2.5 py-2",
        children: [
          /* @__PURE__ */ jsx(Button2, {
            type: "button",
            "aria-label": "Reload the preview",
            onClick: onReload,
            variant: "ghost",
            size: "icon",
            children: /* @__PURE__ */ jsx(RotateCwIcon, {
              "aria-hidden": "true",
              className: cn2(loading && "animate-spin motion-reduce:animate-none")
            })
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2(field, "flex min-w-0 flex-1 items-center gap-1.5 rounded-sm px-2.5 py-1"),
            children: /* @__PURE__ */ jsx("span", {
              className: cn2(mono, "text-muted-foreground min-w-0 truncate"),
              children: origin
            })
          }),
          /* @__PURE__ */ jsx(Button2, {
            type: "button",
            "aria-label": "Open the preview in a new tab",
            onClick: onOpenExternal,
            variant: "ghost",
            size: "icon",
            children: /* @__PURE__ */ jsx(ExternalLinkIcon, {
              "aria-hidden": "true"
            })
          })
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "border-foreground/[0.07] relative min-h-[144px] border-t",
        children: [
          /* @__PURE__ */ jsx("div", {
            "aria-hidden": loading,
            className: cn2("transition-opacity duration-300 motion-reduce:transition-none", loading && "invisible opacity-0"),
            children
          }),
          loading && /* @__PURE__ */ jsx("div", {
            "data-slot": "web-preview-loading",
            className: "absolute inset-0 flex items-center justify-center p-4 text-sm text-muted-foreground",
            children: /* @__PURE__ */ jsx(ShimmerLabel2, {
              children: "Loading preview"
            })
          })
        ]
      })
    ]
  });
}

export { WebPreview2 };
