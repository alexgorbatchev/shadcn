import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  take
} from "./chunk-v8ks0cfq.js";
import {
  paper
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/Timeline.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function Timeline2({
  events,
  visibleCount = events.length,
  fullWidth = false,
  className,
  ...props
}) {
  const shown = take(events, visibleCount);
  const hasTime = shown.some((event) => event.time !== undefined);
  return /* @__PURE__ */ jsx("ol", {
    "data-testid": "Timeline",
    "data-slot": "timeline",
    className: cn2(paper, "grid w-full gap-x-2 rounded-md p-panel-sm", hasTime ? "grid-cols-[1rem_minmax(0,1fr)] sm:grid-cols-[auto_1rem_minmax(0,1fr)]" : "grid-cols-[1rem_minmax(0,1fr)]", !fullWidth && "max-w-sm", className),
    ...props,
    children: shown.map((event, i) => {
      const isLast = i === shown.length - 1;
      return /* @__PURE__ */ jsxs("li", {
        "aria-current": event.when === "now" ? "step" : undefined,
        className: "fade-in slide-in-from-left-1 animate-in fill-mode-both col-span-full grid grid-cols-subgrid duration-300",
        children: [
          hasTime && /* @__PURE__ */ jsx("span", {
            className: "col-start-2 row-start-1 text-base whitespace-nowrap sm:col-start-1 sm:text-end",
            children: /* @__PURE__ */ jsx("span", {
              className: "text-sm text-muted-foreground tabular-nums",
              children: event.time
            })
          }),
          /* @__PURE__ */ jsxs("span", {
            "aria-hidden": "true",
            className: cn2("col-start-1 row-start-1 flex flex-col items-center", hasTime && "row-span-2 sm:col-start-2 sm:row-span-1"),
            children: [
              /* @__PURE__ */ jsx("span", {
                className: cn2("mt-[calc((1lh-0.5rem)/2)] size-2 shrink-0 rounded-full text-base", event.when === "now" && "bg-primary ring-4 ring-primary/15 forced-colors:bg-[Highlight]", event.when === "past" && "bg-muted-foreground forced-colors:bg-[CanvasText]", event.when === "future" && "border-muted-foreground border bg-transparent", event.when === undefined && "bg-foreground forced-colors:bg-[CanvasText]")
              }),
              !isLast && /* @__PURE__ */ jsx("span", {
                className: cn2("w-px flex-1", event.when === "future" ? "bg-foreground/[0.08]" : "bg-foreground/15")
              })
            ]
          }),
          /* @__PURE__ */ jsxs("div", {
            className: cn2("col-start-2 flex min-w-0 items-start gap-2", hasTime ? "row-start-2 sm:col-start-3 sm:row-start-1" : "row-start-1", !isLast && "pb-3"),
            children: [
              /* @__PURE__ */ jsxs("div", {
                className: "flex min-w-0 flex-1 flex-col gap-0.5",
                children: [
                  /* @__PURE__ */ jsx("div", {
                    className: cn2("text-base break-words", event.when === "future" ? "text-foreground/85" : "text-foreground", event.when === "now" && "font-medium"),
                    children: event.title
                  }),
                  event.detail !== undefined && /* @__PURE__ */ jsx("div", {
                    className: "text-muted-foreground text-sm leading-relaxed break-words",
                    children: event.detail
                  }),
                  event.meta !== undefined && /* @__PURE__ */ jsx("div", {
                    "data-slot": "timeline-meta",
                    className: "flex flex-wrap items-center gap-control-gap pt-1",
                    children: event.meta
                  }),
                  !isLast && event.connector !== undefined && /* @__PURE__ */ jsx("div", {
                    "data-slot": "timeline-connector",
                    className: "text-muted-foreground flex flex-wrap items-center gap-1.5 pt-2 text-xs break-words",
                    children: event.connector
                  })
                ]
              }),
              event.actions !== undefined && /* @__PURE__ */ jsx("div", {
                "data-slot": "timeline-actions",
                className: "flex shrink-0 items-center gap-control-gap",
                children: event.actions
              })
            ]
          })
        ]
      }, event.id);
    })
  });
}

export { Timeline2 };
