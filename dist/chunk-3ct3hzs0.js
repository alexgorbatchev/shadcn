import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-s38pbnez.js";
import {
  paper,
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/Diagram.tsx
import { Maximize2Icon, MinusIcon, PlusIcon, RotateCcwIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function Diagram2({
  title,
  zoom,
  children,
  onZoomIn,
  onZoomOut,
  onReset,
  onExpand,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "Diagram",
    "data-slot": "diagram",
    className: cn2(paper, "flex w-full max-w-md flex-col overflow-hidden rounded-md"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-wrap items-center gap-x-3 gap-y-1 px-panel-sm py-control-y",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "min-w-0 grow-[999] truncate text-base font-medium",
            children: title
          }),
          /* @__PURE__ */ jsxs("div", {
            className: "flex grow items-center gap-control-gap",
            children: [
              /* @__PURE__ */ jsxs("span", {
                className: cn2(mono, "me-auto shrink-0 text-muted-foreground tabular-nums"),
                children: [
                  Math.round(zoom * 100),
                  "%"
                ]
              }),
              /* @__PURE__ */ jsx(Button2, {
                type: "button",
                "aria-label": "Zoom out",
                onClick: onZoomOut,
                disabled: !onZoomOut,
                variant: "ghost",
                size: "icon",
                children: /* @__PURE__ */ jsx(MinusIcon, {
                  "aria-hidden": "true"
                })
              }),
              /* @__PURE__ */ jsx(Button2, {
                type: "button",
                "aria-label": "Zoom in",
                onClick: onZoomIn,
                disabled: !onZoomIn,
                variant: "ghost",
                size: "icon",
                children: /* @__PURE__ */ jsx(PlusIcon, {
                  "aria-hidden": "true"
                })
              }),
              /* @__PURE__ */ jsx(Button2, {
                type: "button",
                "aria-label": "Reset the view",
                onClick: onReset,
                disabled: !onReset,
                variant: "ghost",
                size: "icon",
                children: /* @__PURE__ */ jsx(RotateCcwIcon, {
                  "aria-hidden": "true"
                })
              }),
              /* @__PURE__ */ jsx(Button2, {
                type: "button",
                "aria-label": "Open full screen",
                onClick: onExpand,
                disabled: !onExpand,
                variant: "ghost",
                size: "icon",
                children: /* @__PURE__ */ jsx(Maximize2Icon, {
                  "aria-hidden": "true"
                })
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "border-border flex min-h-[160px] items-center justify-center overflow-hidden border-t p-panel",
        children: /* @__PURE__ */ jsx("div", {
          className: "origin-center transition-transform duration-200 ease-out motion-reduce:transition-none",
          style: { transform: `scale(${zoom})` },
          children
        })
      })
    ]
  });
}

export { Diagram2 };
