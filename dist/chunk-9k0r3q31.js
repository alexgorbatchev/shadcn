import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Button2
} from "./chunk-3bh94gze.js";
import {
  paper,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/Diagram.tsx
import { MaximizeIcon, MinusIcon, PlusIcon, RotateCcwIcon } from "lucide-react";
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
        className: "flex items-center gap-1 px-3 py-2",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "min-w-0 flex-1 truncate text-base font-medium",
            children: title
          }),
          /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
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
              "aria-hidden": "true",
              "data-icon": "inline-start"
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
              "aria-hidden": "true",
              "data-icon": "inline-start"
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
              "aria-hidden": "true",
              "data-icon": "inline-start"
            })
          }),
          /* @__PURE__ */ jsx(Button2, {
            type: "button",
            "aria-label": "Open full screen",
            onClick: onExpand,
            disabled: !onExpand,
            variant: "ghost",
            size: "icon",
            children: /* @__PURE__ */ jsx(MaximizeIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            })
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "border-foreground/[0.07] flex min-h-[160px] items-center justify-center overflow-hidden border-t p-4",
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
