import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  indexIn,
  at
} from "./chunk-v8ks0cfq.js";
import {
  paper,
  field,
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ComputerUse.tsx
import { MousePointer2Icon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ComputerUse2({ url, steps, activeIndex, children, ...props }) {
  const index = indexIn(steps, activeIndex);
  const active = at(steps, index);
  const trail = steps.slice(Math.max(0, index - 2), index + 1);
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ComputerUse",
    "data-slot": "computer-use",
    className: cn2(paper, "flex w-full max-w-md flex-col overflow-hidden rounded-md"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-2 px-panel-sm py-control-y",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "flex shrink-0 gap-1",
            children: ["bg-destructive/50", "bg-warning/50", "bg-success/50"].map((tint) => /* @__PURE__ */ jsx("span", {
              "aria-hidden": true,
              className: cn2("size-2 rounded-full", tint)
            }, tint))
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2(field, mono, "text-muted-foreground min-w-0 flex-1 truncate rounded-sm px-2.5 py-1"),
            children: url
          })
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "border-border relative min-h-[136px] overflow-hidden border-t",
        children: [
          children,
          /* @__PURE__ */ jsxs("svg", {
            "aria-hidden": "true",
            focusable: "false",
            className: "pointer-events-none absolute inset-0 size-full text-primary",
            children: [
              trail.map((step, i) => /* @__PURE__ */ jsx("circle", {
                cx: `${step.x}%`,
                cy: `${step.y}%`,
                r: 4,
                fill: "currentColor",
                opacity: 0.18 * (i + 1)
              }, step.id)),
              active ? /* @__PURE__ */ jsx(MousePointer2Icon, {
                x: `${active.x}%`,
                y: `${active.y}%`,
                size: 14,
                fill: "currentColor"
              }) : null
            ]
          })
        ]
      }),
      active && /* @__PURE__ */ jsxs("div", {
        className: "border-border flex items-center gap-2 border-t px-panel-sm py-control-y",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "shrink-0 text-sm text-muted-foreground",
            children: active.action
          }),
          /* @__PURE__ */ jsx("span", {
            className: "text-foreground/80 min-w-0 flex-1 truncate text-base",
            children: active.target
          }),
          /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
            children: [
              index + 1,
              "/",
              steps.length
            ]
          })
        ]
      })
    ]
  });
}

export { ComputerUse2 };
