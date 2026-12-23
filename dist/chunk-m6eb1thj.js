import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/MessageTiming.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function MessageTiming2({ stats, streaming, className, ...props }) {
  return /* @__PURE__ */ jsx("dl", {
    "data-testid": "MessageTiming",
    "data-slot": "message-timing",
    className: cn2(cn2("fade-in animate-in m-0 flex w-full max-w-sm flex-wrap items-center gap-x-3 gap-y-1 duration-500 motion-reduce:animate-none"), className),
    ...props,
    children: stats.map((stat) => /* @__PURE__ */ jsxs("div", {
      className: "flex items-baseline gap-1",
      children: [
        /* @__PURE__ */ jsx("dt", {
          className: cn2(mono, "text-muted-foreground"),
          children: stat.label
        }),
        /* @__PURE__ */ jsx("dd", {
          className: cn2(mono, "m-0 tabular-nums", streaming ? "text-primary" : "text-muted-foreground"),
          children: stat.value
        })
      ]
    }, stat.label))
  });
}

export { MessageTiming2 };
