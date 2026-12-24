import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-9dt4nref.js";
import {
  RowIcon
} from "./chunk-e1zc67xj.js";
import {
  paper,
  mono
} from "./chunk-4yssm9ne.js";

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
        className: "flex items-start gap-2.5 px-4 pt-3.5 pb-3",
        children: [
          /* @__PURE__ */ jsx(RowIcon, {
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
                className: cn2(mono, "text-muted-foreground truncate"),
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
        className: "border-foreground/[0.07] flex flex-col gap-2.5 border-t px-4 py-3.5",
        children: turns.map((turn) => /* @__PURE__ */ jsx("div", {
          className: cn2("text-base leading-relaxed", turn.role === "user" ? "bg-foreground/[0.05] ms-auto max-w-[85%] rounded-md px-3 py-2" : "text-muted-foreground"),
          children: turn.text
        }, turn.id))
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "border-foreground/[0.07] flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground"),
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
