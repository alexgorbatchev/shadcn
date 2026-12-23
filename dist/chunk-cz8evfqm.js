import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  field,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/AgentHandoff.tsx
import { ArrowRightIcon, BotIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function AgentHandoff2({
  from,
  to,
  reason,
  carried,
  settled,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "AgentHandoff",
    "data-slot": "agent-handoff",
    className: cn2(cn2("flex w-full max-w-sm flex-col gap-2"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-2",
        children: [
          /* @__PURE__ */ jsxs("span", {
            className: cn2(field, "text-muted-foreground flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-sm transition-opacity duration-500", settled && "border-dashed"),
            children: [
              /* @__PURE__ */ jsx(BotIcon, {
                "aria-hidden": "true",
                className: cn2("size-3.5")
              }),
              from
            ]
          }),
          /* @__PURE__ */ jsx(ArrowRightIcon, {
            "aria-hidden": "true",
            className: cn2("size-3.5", settled ? "text-muted-foreground" : "text-primary")
          }),
          /* @__PURE__ */ jsxs("span", {
            className: cn2("flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-sm transition-colors duration-500", settled ? cn2(field, "text-foreground") : "border-transparent bg-primary/15 text-primary"),
            children: [
              /* @__PURE__ */ jsx(BotIcon, {
                "aria-hidden": "true",
                className: cn2("size-3.5")
              }),
              to
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx("p", {
        className: "text-muted-foreground text-sm leading-relaxed",
        children: reason
      }),
      carried.length > 0 && /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-1",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground"),
            children: "carried over"
          }),
          carried.map((item) => /* @__PURE__ */ jsx("span", {
            className: "text-muted-foreground border-foreground/12 border-s ps-2.5 text-sm leading-relaxed",
            children: item
          }, item))
        ]
      })
    ]
  });
}

export { AgentHandoff2 };
