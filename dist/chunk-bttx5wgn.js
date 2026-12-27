import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-n55bgxnb.js";
import {
  IconSlot2
} from "./chunk-fsemjvmp.js";
import {
  UserBubble
} from "./chunk-ake4ezjf.js";
import {
  paper
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/SharedConversation.tsx
import { ArrowRightIcon, LinkIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function SharedConversation2({
  title,
  sharedBy,
  sharedAt,
  turns,
  onContinue,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "SharedConversation",
    "data-slot": "shared-conversation",
    className: cn2(cn2(paper, "flex w-full max-w-sm flex-col overflow-hidden rounded-md"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-start gap-2.5 p-panel-sm",
        children: [
          /* @__PURE__ */ jsx(IconSlot2, {
            text: "base",
            children: /* @__PURE__ */ jsx(LinkIcon, {
              "aria-hidden": "true",
              className: "size-4"
            })
          }),
          /* @__PURE__ */ jsxs("div", {
            className: "flex min-w-0 flex-1 flex-col",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "truncate text-base font-medium",
                children: title
              }),
              /* @__PURE__ */ jsxs("span", {
                className: "truncate text-sm text-muted-foreground",
                children: [
                  "shared by ",
                  sharedBy,
                  " · ",
                  sharedAt
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "border-border flex flex-col gap-2.5 border-t p-panel-sm",
        children: turns.map((turn) => turn.role === "user" ? /* @__PURE__ */ jsx(UserBubble, {
          children: turn.text
        }, turn.id) : /* @__PURE__ */ jsx("p", {
          className: "text-sm leading-relaxed",
          children: turn.text
        }, turn.id))
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "border-border flex flex-wrap items-center justify-between gap-2 border-t p-panel-sm",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-sm text-muted-foreground",
            children: "read only"
          }),
          /* @__PURE__ */ jsxs(Button2, {
            type: "button",
            onClick: onContinue,
            variant: "default",
            children: [
              /* @__PURE__ */ jsx(ArrowRightIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start",
                className: "rtl:rotate-180"
              }),
              "Continue in your own chat"
            ]
          })
        ]
      })
    ]
  });
}

export { SharedConversation2 };
