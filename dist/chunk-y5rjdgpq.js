import {
  ReorderContext,
  findReorderItem,
  ReorderHandle2,
  ReorderItem2
} from "./chunk-gxj8ktkr.js";
import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  usePrefersReducedMotion
} from "./chunk-jy57625a.js";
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
import { useContext, useEffect, useRef } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var RAISED = "pointer-events-none relative z-1 [&_:is(a,button,input,select,textarea,label,summary,[role=button])]:pointer-events-auto!";
function Timeline2({
  events,
  visibleCount = events.length,
  fullWidth = false,
  selectedId,
  highlightedId,
  onSelect,
  onFocusedEventChange,
  reveal,
  className,
  ...props
}) {
  const shown = take(events, visibleCount);
  const reorder = useContext(ReorderContext);
  const isReorderable = (id) => reorder !== null && findReorderItem(reorder.lists, id) !== undefined;
  const hasTime = shown.some((event) => event.time !== undefined);
  const itemsRef = useRef(new Map);
  const revealedRef = useRef(reveal);
  const reducedMotion = usePrefersReducedMotion();
  useEffect(() => {
    if (reveal === revealedRef.current)
      return;
    revealedRef.current = reveal;
    if (!reveal)
      return;
    itemsRef.current.get(reveal.id)?.scrollIntoView({ block: "nearest", behavior: reducedMotion ? "instant" : "smooth" });
  }, [reveal, reducedMotion]);
  return /* @__PURE__ */ jsx("ol", {
    "data-testid": "Timeline",
    "data-slot": "timeline",
    className: cn2(paper, "grid w-full gap-x-2 rounded-md p-panel-sm", hasTime ? "grid-cols-[1rem_minmax(0,1fr)] sm:grid-cols-[auto_1rem_minmax(0,1fr)]" : "grid-cols-[1rem_minmax(0,1fr)]", !fullWidth && "max-w-sm", className),
    ...props,
    children: shown.map((event, i) => {
      const isLast = i === shown.length - 1;
      const isSelectable = onSelect !== undefined && event.selectionLabel !== undefined;
      const isSelected = event.id === selectedId;
      const isHighlighted = event.id === highlightedId;
      return /* @__PURE__ */ jsxs(ReorderItem2, {
        itemId: event.id,
        render: /* @__PURE__ */ jsx("li", {}),
        ref: (item) => {
          if (item)
            itemsRef.current.set(event.id, item);
          return () => {
            itemsRef.current.delete(event.id);
          };
        },
        "aria-current": event.when === "now" ? "step" : undefined,
        "data-selected": isSelected || undefined,
        "data-highlighted": isHighlighted || undefined,
        onPointerEnter: isSelectable ? (enter) => enter.pointerType !== "touch" && onFocusedEventChange?.(event.id) : undefined,
        onPointerLeave: isSelectable ? (leave) => leave.pointerType !== "touch" && onFocusedEventChange?.(null) : undefined,
        onFocus: isSelectable ? (focus) => focus.target.matches(":focus-visible") && onFocusedEventChange?.(event.id) : undefined,
        onBlur: isSelectable ? (blur) => !blur.currentTarget.contains(blur.relatedTarget) && onFocusedEventChange?.(null) : undefined,
        className: "group/event fade-in slide-in-from-left-1 animate-in fill-mode-both relative col-span-full grid grid-cols-subgrid scroll-my-2 duration-300",
        children: [
          isSelectable && /* @__PURE__ */ jsx(AnalyticsButton, {
            component: "Timeline",
            type: "button",
            "data-slot": "timeline-select",
            "aria-label": event.selectionLabel,
            "aria-pressed": isSelected,
            onClick: () => onSelect(event.id),
            className: cn2("absolute -inset-x-1.5 -top-1.5 cursor-pointer rounded-sm border border-transparent outline-none transition-colors hover:bg-muted/60 focus-visible:border-focus focus-visible:ring-(length:--focus-extra) focus-visible:ring-focus group-data-highlighted/event:bg-muted/60 aria-pressed:border-primary aria-pressed:bg-primary/10 aria-pressed:focus-visible:ring-(length:--focus-line) motion-reduce:transition-none", isLast ? "-bottom-1.5" : "bottom-1.5")
          }),
          hasTime && /* @__PURE__ */ jsx("span", {
            className: cn2("col-start-2 row-start-1 text-base whitespace-nowrap sm:col-start-1 sm:text-end", isSelectable && RAISED),
            children: /* @__PURE__ */ jsx("span", {
              className: "text-sm text-muted-foreground tabular-nums",
              children: event.time
            })
          }),
          /* @__PURE__ */ jsxs("span", {
            "aria-hidden": "true",
            className: cn2("col-start-1 row-start-1 flex flex-col items-center", isSelectable && RAISED, hasTime && "row-span-2 sm:col-start-2 sm:row-span-1"),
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
            className: cn2("col-start-2 flex min-w-0 items-start gap-2", hasTime ? "row-start-2 sm:col-start-3 sm:row-start-1" : "row-start-1", !isLast && "pb-3", isSelectable && RAISED),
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
              (event.actions !== undefined || isReorderable(event.id)) && /* @__PURE__ */ jsxs("div", {
                "data-slot": "timeline-actions",
                className: "flex shrink-0 items-center gap-control-gap",
                children: [
                  /* @__PURE__ */ jsx(ReorderHandle2, {
                    itemId: event.id
                  }),
                  event.actions
                ]
              })
            ]
          })
        ]
      }, event.id);
    })
  });
}

export { Timeline2 };
