import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  UserBubble
} from "./chunk-7k4mw693.js";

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
                className: "h-px bg-border flex-1"
              }),
              /* @__PURE__ */ jsx("span", {
                className: "text-sm text-muted-foreground",
                children: message.day
              }),
              /* @__PURE__ */ jsx("span", {
                className: "h-px bg-border flex-1"
              })
            ]
          }),
          /* @__PURE__ */ jsxs("div", {
            className: cn2("group flex items-baseline gap-2", message.role === "user" && "flex-row-reverse"),
            children: [
              /* @__PURE__ */ jsx("div", {
                className: "max-w-[80%] min-w-0 text-sm leading-relaxed break-words",
                children: message.role === "user" ? /* @__PURE__ */ jsx(UserBubble, {
                  maxWidth: "full",
                  children: message.text
                }) : message.text
              }),
              /* @__PURE__ */ jsx("span", {
                className: cn2("text-sm text-muted-foreground opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 shrink-0 tabular-nums transition-opacity"),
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
