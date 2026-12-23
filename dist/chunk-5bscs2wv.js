import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Button2
} from "./chunk-4je1rgy2.js";
import {
  paper,
  field,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/MessageQueue.tsx
import { ArrowUpIcon, XIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function MessageQueue2({ running, queued, onCancel, ...props }) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "MessageQueue",
    "data-slot": "message-queue",
    className: cn2("flex w-full max-w-sm flex-col gap-2"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: cn2(paper, "flex items-center gap-2.5 rounded-md p-3"),
        children: [
          /* @__PURE__ */ jsxs("span", {
            className: "relative flex size-2 shrink-0",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "absolute inline-flex size-full animate-ping rounded-full bg-primary/60 motion-reduce:hidden"
              }),
              /* @__PURE__ */ jsx("span", {
                className: "relative inline-flex size-2 rounded-full bg-primary bg-primary"
              })
            ]
          }),
          /* @__PURE__ */ jsx("span", {
            className: "text-foreground/90 min-w-0 flex-1 truncate text-base",
            children: running
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground shrink-0"),
            children: "running"
          })
        ]
      }),
      queued.length > 0 && /* @__PURE__ */ jsxs("div", {
        className: "flex items-baseline justify-between px-1",
        children: [
          /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground"),
            children: [
              queued.length,
              " queued"
            ]
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground"),
            children: "sends when this finishes"
          })
        ]
      }),
      /* @__PURE__ */ jsx("ul", {
        className: "flex flex-col gap-1.5",
        children: queued.map((message, index) => /* @__PURE__ */ jsxs("li", {
          className: cn2(field, "fade-in slide-in-from-bottom-1 animate-in fill-mode-both flex items-center gap-2.5 rounded-md py-2 pr-2 pl-3 duration-300"),
          children: [
            /* @__PURE__ */ jsx("span", {
              className: cn2(mono, "text-muted-foreground w-3 shrink-0 tabular-nums"),
              children: index + 1
            }),
            /* @__PURE__ */ jsx("span", {
              className: "text-foreground/60 min-w-0 flex-1 truncate text-base",
              children: message.text
            }),
            /* @__PURE__ */ jsx(ArrowUpIcon, {
              "aria-hidden": "true",
              className: cn2("size-3.5")
            }),
            onCancel && /* @__PURE__ */ jsx(Button2, {
              type: "button",
              "aria-label": `Remove "${message.text}" from the queue`,
              onClick: () => onCancel(message.id),
              variant: "ghost",
              size: "icon",
              children: /* @__PURE__ */ jsx(XIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              })
            })
          ]
        }, message.id))
      })
    ]
  });
}

export { MessageQueue2 };
