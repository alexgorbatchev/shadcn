import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  take,
  pct
} from "./chunk-v8ks0cfq.js";
import {
  card,
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/TraceWaterfall.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var TONE = {
  running: "bg-primary",
  completed: "bg-muted-foreground",
  failed: "bg-destructive"
};
function TraceWaterfall2({
  spans,
  totalMs,
  visibleCount,
  className,
  ...props
}) {
  const span = totalMs || 1;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "TraceWaterfall",
    "data-slot": "trace-waterfall",
    className: cn2(card, "max-w-md gap-2", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-baseline justify-between",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-base font-medium",
            children: "Trace"
          }),
          /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground tabular-nums"),
            children: [
              totalMs,
              "ms"
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "grid grid-cols-[7.5rem_minmax(0,1fr)_auto] gap-x-2 gap-y-1",
        children: take(spans, visibleCount).map((item) => {
          const left = pct(item.startMs, span);
          const width = Math.max(1.5, pct(item.durationMs, span));
          return /* @__PURE__ */ jsxs("div", {
            className: "fade-in slide-in-from-left-1 animate-in fill-mode-both col-span-full grid grid-cols-subgrid items-center duration-300",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "text-muted-foreground min-w-0 truncate text-sm",
                style: { paddingInlineStart: `${item.depth * 0.75}rem` },
                children: item.name
              }),
              /* @__PURE__ */ jsx("span", {
                role: "img",
                "aria-label": `${item.status}, starts at ${item.startMs}ms, runs ${item.durationMs}ms`,
                className: "relative flex h-4 min-w-0 items-center",
                children: /* @__PURE__ */ jsx("span", {
                  className: cn2("absolute h-[7px] rounded-mark transition-[width] duration-500 ease-out motion-reduce:transition-none", TONE[item.status], item.status === "running" && "animate-pulse"),
                  style: { insetInlineStart: `${left}%`, width: `${width}%` }
                })
              }),
              /* @__PURE__ */ jsxs("span", {
                className: cn2(mono, "text-muted-foreground text-end tabular-nums"),
                children: [
                  item.durationMs,
                  "ms"
                ]
              })
            ]
          }, item.id);
        })
      })
    ]
  });
}

export { TraceWaterfall2 };
