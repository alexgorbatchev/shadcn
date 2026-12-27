import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-n55bgxnb.js";
import {
  paper,
  field
} from "./chunk-fw9zexth.js";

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
        className: cn2("relative h-40 bg-secondary", pins.length > 0 && "border-b border-frame-edge"),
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
                strokeWidth: "1",
                vectorEffect: "non-scaling-stroke"
              }, `h${y}`)),
              [22, 50, 74].map((x) => /* @__PURE__ */ jsx("line", {
                x1: x,
                x2: x,
                y1: "0",
                y2: "100",
                className: "stroke-foreground/[0.06]",
                strokeWidth: "1",
                vectorEffect: "non-scaling-stroke"
              }, `v${x}`)),
              route && pins.length > 1 && /* @__PURE__ */ jsxs("g", {
                fill: "none",
                strokeDasharray: "6 5",
                strokeLinecap: "round",
                children: [
                  /* @__PURE__ */ jsx("polyline", {
                    points: path,
                    strokeWidth: "4",
                    vectorEffect: "non-scaling-stroke",
                    className: "stroke-foreground"
                  }),
                  /* @__PURE__ */ jsx("polyline", {
                    points: path,
                    strokeWidth: "2",
                    vectorEffect: "non-scaling-stroke",
                    className: "stroke-primary"
                  })
                ]
              })
            ]
          }),
          pins.map((pin) => {
            const className = "absolute flex size-6 touch-target -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-(length:--focus-line) focus-visible:outline-background focus-visible:ring-(length:--focus-line) focus-visible:ring-offset-2 focus-visible:ring-foreground";
            const content = /* @__PURE__ */ jsx("span", {
              className: cn2("block rounded-full border-2 transition-all duration-200 motion-reduce:transition-none", pin.id === activeId ? "border-background size-3.5 bg-primary" : "border-background size-2.5 bg-muted-foreground")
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
      pins.length > 0 && /* @__PURE__ */ jsx("div", {
        className: "flex flex-col gap-1 p-panel-sm",
        children: pins.map((pin) => {
          const active = pin.id === activeId;
          const content = /* @__PURE__ */ jsxs("span", {
            className: "flex w-full min-w-0 items-baseline gap-2",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "min-w-0 flex-1 truncate text-base text-foreground",
                children: pin.label
              }),
              /* @__PURE__ */ jsx("span", {
                className: "shrink-0 text-sm font-normal text-muted-foreground tabular-nums",
                children: pin.detail
              })
            ]
          });
          return onSelect ? /* @__PURE__ */ jsx(Button2, {
            type: "button",
            variant: "ghost",
            align: "start",
            size: "content",
            fullWidth: true,
            className: active ? "bg-secondary" : undefined,
            "aria-current": active || undefined,
            onClick: () => onSelect(pin.id),
            children: content
          }, pin.id) : /* @__PURE__ */ jsx("div", {
            "aria-current": active || undefined,
            className: cn2("rounded-sm border px-control-x py-2", active ? field : "border-transparent"),
            children: content
          }, pin.id);
        })
      })
    ]
  });
}

export { MapAnswer2 };
