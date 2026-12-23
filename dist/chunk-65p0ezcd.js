import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/DaySeparator.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function DaySeparator2({ messages, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "DaySeparator",
    "data-slot": "day-separator",
    className: "flex w-full max-w-sm flex-col gap-2 text-sm",
    ...props,
    children: messages.map((message, index) => {
      const isNewDay = message.day !== messages[index - 1]?.day;
      return /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-2",
        children: [
          isNewDay && /* @__PURE__ */ jsxs("div", {
            role: "separator",
            "aria-label": message.day,
            className: "flex items-center gap-2 py-1",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "bg-foreground/[0.08] h-px flex-1"
              }),
              /* @__PURE__ */ jsx("span", {
                className: cn2(mono, "text-muted-foreground"),
                children: message.day
              }),
              /* @__PURE__ */ jsx("span", {
                className: "bg-foreground/[0.08] h-px flex-1"
              })
            ]
          }),
          /* @__PURE__ */ jsxs("div", {
            className: cn2("group flex items-baseline gap-2", message.role === "user" && "flex-row-reverse"),
            children: [
              /* @__PURE__ */ jsx("span", {
                className: cn2("max-w-[80%] text-base leading-relaxed break-words", message.role === "user" ? "bg-foreground/[0.05] rounded-md px-3.5 py-2" : "text-foreground/75"),
                children: message.text
              }),
              /* @__PURE__ */ jsx("span", {
                className: cn2(mono, "text-muted-foreground opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 shrink-0 tabular-nums transition-opacity"),
                children: message.time
              })
            ]
          })
        ]
      }, message.id);
    })
  });
}

export { DaySeparator2 };
