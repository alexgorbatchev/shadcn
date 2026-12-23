import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Button2
} from "./chunk-4je1rgy2.js";
import {
  paper,
  field,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/MapAnswer.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function MapAnswer2({ pins, activeId, route, onSelect, ...props }) {
  const path = pins.map((pin) => `${pin.x},${pin.y}`).join(" ");
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "MapAnswer",
    "data-slot": "map-answer",
    className: cn2(paper, "flex w-full max-w-sm flex-col overflow-hidden rounded-md"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: cn2(field, "relative h-40"),
        children: [
          /* @__PURE__ */ jsxs("svg", {
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            "aria-hidden": true,
            className: "absolute inset-0 size-full",
            children: [
              [18, 42, 66, 88].map((y) => /* @__PURE__ */ jsx("line", {
                x1: "0",
                x2: "100",
                y1: y,
                y2: y,
                className: "stroke-foreground/[0.06]",
                strokeWidth: "0.6"
              }, `h${y}`)),
              [22, 50, 74].map((x) => /* @__PURE__ */ jsx("line", {
                x1: x,
                x2: x,
                y1: "0",
                y2: "100",
                className: "stroke-foreground/[0.06]",
                strokeWidth: "0.6"
              }, `v${x}`)),
              route && pins.length > 1 && /* @__PURE__ */ jsx("polyline", {
                points: path,
                fill: "none",
                strokeWidth: "1.2",
                strokeDasharray: "3 2",
                strokeLinecap: "round",
                className: "stroke-primary/60 stroke-primary/60"
              })
            ]
          }),
          pins.map((pin) => {
            const className = "focus-visible:ring-foreground/30 absolute flex size-6 -translate-x-1/2 -/2 items-center justify-center rounded-full outline-none focus-visible:ring-1";
            const content = /* @__PURE__ */ jsx("span", {
              className: cn2("block rounded-full border-2 transition-all duration-200 motion-reduce:transition-none", pin.id === activeId ? "border-background size-3.5 bg-primary bg-primary" : "border-background bg-foreground/45 size-2.5")
            });
            return onSelect ? /* @__PURE__ */ jsx(AnalyticsButton, {
              component: "MapAnswer",
              type: "button",
              "aria-label": pin.label,
              "aria-current": pin.id === activeId || undefined,
              onClick: () => onSelect(pin.id),
              className,
              style: { left: `${pin.x}%`, top: `${pin.y}%` },
              children: content
            }, pin.id) : /* @__PURE__ */ jsx("span", {
              role: "img",
              "aria-label": pin.label,
              "aria-current": pin.id === activeId || undefined,
              className,
              style: { left: `${pin.x}%`, top: `${pin.y}%` },
              children: content
            }, pin.id);
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex flex-col",
        children: pins.map((pin) => {
          const className = cn2("border-foreground/[0.06] flex items-baseline gap-2 border-t px-3.5 py-2 text-start transition-colors", pin.id === activeId ? "bg-foreground/[0.03]" : onSelect ? "hover:bg-foreground/[0.02]" : undefined);
          const content = /* @__PURE__ */ jsxs("span", {
            className: "flex w-full items-baseline gap-2",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "text-foreground/85 min-w-0 flex-1 truncate text-base",
                children: pin.label
              }),
              /* @__PURE__ */ jsx("span", {
                className: cn2(mono, "text-muted-foreground shrink-0"),
                children: pin.detail
              })
            ]
          });
          return onSelect ? /* @__PURE__ */ jsx(Button2, {
            type: "button",
            variant: "ghost",
            align: "start",
            "aria-current": pin.id === activeId || undefined,
            onClick: () => onSelect(pin.id),
            children: content
          }, pin.id) : /* @__PURE__ */ jsx("div", {
            "aria-current": pin.id === activeId || undefined,
            className,
            children: content
          }, pin.id);
        })
      })
    ]
  });
}

export { MapAnswer2 };
