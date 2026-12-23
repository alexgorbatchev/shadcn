import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Popover2,
  PopoverTrigger2,
  PopoverContent2,
  PopoverTitle2
} from "./chunk-eb9mcgv6.js";

// src/components/assistant-ui/native/MessageTiming.tsx
import { useMessageTiming } from "@assistant-ui/react";
import { jsx, jsxs } from "react/jsx-runtime";
var formatTimingMs = (ms) => {
  if (ms < 1000)
    return `${Math.round(ms)}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
};
function MessageTiming3({
  className,
  side = "right"
}) {
  const timing = useMessageTiming();
  if (timing?.totalStreamTime === undefined)
    return null;
  return /* @__PURE__ */ jsxs(Popover2, {
    children: [
      /* @__PURE__ */ jsx(PopoverTrigger2, {
        openOnHover: true,
        render: /* @__PURE__ */ jsx(AnalyticsButton, {
          component: "MessageTiming",
          type: "button",
          "data-slot": "message-timing-trigger",
          "aria-label": "Message timing",
          className: cn2("text-muted-foreground hover:bg-accent hover:text-accent-foreground relative touch-target flex h-control-sm items-center rounded-sm px-control-x font-mono text-sm tabular-nums transition-colors", className)
        }),
        children: formatTimingMs(timing.totalStreamTime)
      }),
      /* @__PURE__ */ jsxs(PopoverContent2, {
        side,
        sideOffset: 8,
        "data-slot": "message-timing-popover",
        children: [
          /* @__PURE__ */ jsx(PopoverTitle2, {
            children: "Message timing"
          }),
          /* @__PURE__ */ jsxs("div", {
            className: "grid min-w-35 gap-1.5 text-sm",
            children: [
              timing.firstTokenTime !== undefined && /* @__PURE__ */ jsxs("div", {
                className: "flex items-center justify-between gap-4",
                children: [
                  /* @__PURE__ */ jsx("span", {
                    className: "text-muted-foreground",
                    children: "First token"
                  }),
                  /* @__PURE__ */ jsx("span", {
                    className: "font-mono tabular-nums",
                    children: formatTimingMs(timing.firstTokenTime)
                  })
                ]
              }),
              /* @__PURE__ */ jsxs("div", {
                className: "flex items-center justify-between gap-4",
                children: [
                  /* @__PURE__ */ jsx("span", {
                    className: "text-muted-foreground",
                    children: "Total"
                  }),
                  /* @__PURE__ */ jsx("span", {
                    className: "font-mono tabular-nums",
                    children: formatTimingMs(timing.totalStreamTime)
                  })
                ]
              }),
              timing.tokensPerSecond !== undefined && /* @__PURE__ */ jsxs("div", {
                className: "flex items-center justify-between gap-4",
                children: [
                  /* @__PURE__ */ jsx("span", {
                    className: "text-muted-foreground",
                    children: "Speed"
                  }),
                  /* @__PURE__ */ jsxs("span", {
                    className: "font-mono tabular-nums",
                    children: [
                      timing.tokensPerSecond.toFixed(1),
                      " tok/s"
                    ]
                  })
                ]
              }),
              /* @__PURE__ */ jsxs("div", {
                className: "flex items-center justify-between gap-4",
                children: [
                  /* @__PURE__ */ jsx("span", {
                    className: "text-muted-foreground",
                    children: "Chunks"
                  }),
                  /* @__PURE__ */ jsx("span", {
                    className: "font-mono tabular-nums",
                    children: timing.totalChunks
                  })
                ]
              })
            ]
          })
        ]
      })
    ]
  });
}

export { MessageTiming3 };
