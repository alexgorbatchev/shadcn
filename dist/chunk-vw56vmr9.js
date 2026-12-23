import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  HoverCard2,
  HoverCardTrigger2,
  HoverCardContent2
} from "./chunk-fe8xfbza.js";
import {
  clamp
} from "./chunk-v8ks0cfq.js";

// src/components/assistant-ui/elements/ConversationMap.tsx
import { useCallback, useRef, useState } from "react";
import { PreviewCard } from "@base-ui/react/preview-card";
import { jsx, jsxs } from "react/jsx-runtime";
var TICK = '[data-slot="conversation-map-tick"]';
function ConversationMap2({
  entries,
  activeId,
  visibleIds,
  onSelect,
  side = "right",
  onKeyDown,
  ...props
}) {
  const railRef = useRef(null);
  const [handle] = useState(() => PreviewCard.createHandle());
  const [focusedIndex, setFocusedIndex] = useState(null);
  const inView = new Set(visibleIds);
  const activeIndex = entries.findIndex((entry) => entry.id === activeId);
  const tabbableIndex = clamp(focusedIndex ?? Math.max(0, activeIndex), 0, Math.max(0, entries.length - 1));
  const handleKeyDown = useCallback((event) => {
    onKeyDown?.(event);
    if (event.defaultPrevented)
      return;
    const ticks = railRef.current?.querySelectorAll(TICK);
    if (!ticks?.length)
      return;
    const current = Array.prototype.indexOf.call(ticks, event.target);
    if (current === -1)
      return;
    const next = {
      ArrowUp: current - 1,
      ArrowDown: current + 1,
      Home: 0,
      End: ticks.length - 1
    }[event.key];
    if (next === undefined)
      return;
    event.preventDefault();
    ticks[clamp(next, 0, ticks.length - 1)]?.focus();
  }, [onKeyDown]);
  return /* @__PURE__ */ jsxs("nav", {
    "data-testid": "ConversationMap",
    "data-slot": "conversation-map",
    ref: railRef,
    "aria-label": "Conversation map",
    onKeyDown: handleKeyDown,
    className: cn2("group/rail flex h-full w-6 flex-col justify-center"),
    ...props,
    children: [
      entries.map((entry, index) => {
        const current = index === activeIndex;
        const onScreen = current || inView.has(entry.id);
        return /* @__PURE__ */ jsx(HoverCardTrigger2, {
          handle,
          payload: entry,
          delay: 120,
          closeDelay: 80,
          render: /* @__PURE__ */ jsx(AnalyticsButton, {
            component: "ConversationMap",
            type: "button"
          }),
          "data-slot": "conversation-map-tick",
          "data-active": current ? "" : undefined,
          "data-in-view": onScreen ? "" : undefined,
          "aria-label": entry.title,
          "aria-current": current ? "true" : undefined,
          tabIndex: index === tabbableIndex ? 0 : -1,
          onFocus: () => setFocusedIndex(index),
          onClick: onSelect ? () => onSelect(entry.id) : undefined,
          className: "group flex max-h-3.5 min-h-0 flex-1 items-center outline-none",
          children: /* @__PURE__ */ jsx("span", {
            className: cn2("w-3 rounded-full transition-[width,height,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none", current ? "bg-foreground/90 h-[3px] group-focus-within/rail:w-6 group-hover/rail:w-6" : cn2("group-hover:bg-foreground/70 group-focus-visible:bg-foreground/70 h-0.5", "group-hover:w-6! group-focus-visible:w-6!", onScreen ? "bg-foreground/50 group-focus-within/rail:w-[18px] group-hover/rail:w-[18px]" : "bg-foreground/15"))
          })
        }, entry.id);
      }),
      /* @__PURE__ */ jsx(HoverCard2, {
        handle,
        children: ({ payload }) => /* @__PURE__ */ jsxs(HoverCardContent2, {
          side,
          sideOffset: 10,
          children: [
            /* @__PURE__ */ jsx("p", {
              className: "line-clamp-2 font-medium",
              children: payload?.title
            }),
            payload?.preview && /* @__PURE__ */ jsx("p", {
              className: "mt-control-gap line-clamp-3 text-muted-foreground",
              children: payload.preview
            })
          ]
        })
      })
    ]
  });
}

export { ConversationMap2 };
