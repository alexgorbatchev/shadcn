import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  take
} from "./chunk-v8ks0cfq.js";

// src/components/assistant-ui/elements/StreamingText.tsx
import { useMemo } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
function StreamingText2({ segments, count, streaming, className, ...props }) {
  const words = useMemo(() => segments.flatMap((segment) => segment.text.split(" ").map((word) => ({ word, mono: segment.mono ?? false }))), [segments]);
  const shown = take(words, count);
  return /* @__PURE__ */ jsxs("p", {
    "data-testid": "StreamingText",
    "data-slot": "streaming-text",
    className: cn2(cn2("min-h-[136px] max-w-sm text-sm leading-relaxed text-pretty"), className),
    ...props,
    children: [
      shown.map(({ word, mono: isMono }, i) => {
        const fresh = streaming && shown.length - 1 - i < 2;
        return /* @__PURE__ */ jsxs("span", {
          className: "fade-in animate-in fill-mode-both duration-500 motion-reduce:animate-none",
          children: [
            /* @__PURE__ */ jsx("span", {
              className: cn2("transition-colors duration-700 motion-reduce:transition-none", fresh && "text-primary text-primary", isMono && "bg-foreground/[0.06] rounded-md px-1.5 py-0.5 font-mono text-[0.85em]"),
              children: word
            }),
            " "
          ]
        }, i);
      }),
      streaming && shown.length > 0 && /* @__PURE__ */ jsx("span", {
        "aria-hidden": true,
        className: "-mb-0.5 ml-0.5 inline-block h-4 w-0.5 animate-pulse rounded-full bg-primary bg-primary"
      })
    ]
  });
}

export { StreamingText2 };
