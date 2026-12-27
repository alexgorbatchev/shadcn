import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Badge2
} from "./chunk-s5jswxf8.js";
import {
  Button2
} from "./chunk-4qx0c2jr.js";
import {
  IconSlot2
} from "./chunk-fsemjvmp.js";
import {
  useReceiptFocus
} from "./chunk-vxvaaptq.js";
import {
  card
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/PermissionGrant.tsx
import { CheckIcon, KeyRoundIcon, XIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function PermissionGrant2({
  capability,
  requester,
  reach,
  scope,
  onGrant,
  className,
  ...props
}) {
  const { receiptRef, focusHandlers } = useReceiptFocus(props);
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "PermissionGrant",
    "data-slot": "permission-grant",
    className: cn2(card, "max-w-sm gap-3", className),
    ...props,
    ...focusHandlers,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-start gap-2",
        children: [
          /* @__PURE__ */ jsx(IconSlot2, {
            text: "base",
            children: /* @__PURE__ */ jsx(KeyRoundIcon, {
              "aria-hidden": "true",
              className: "size-4"
            })
          }),
          /* @__PURE__ */ jsxs("div", {
            className: "flex min-w-0 flex-1 flex-col",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "truncate text-base font-medium",
                children: capability
              }),
              /* @__PURE__ */ jsxs("span", {
                className: "text-muted-foreground truncate text-sm",
                children: [
                  "requested by ",
                  requester
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-1",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-sm text-muted-foreground",
            children: "this grants"
          }),
          reach.map((item) => /* @__PURE__ */ jsxs("span", {
            className: "text-muted-foreground flex items-start gap-2 text-sm",
            children: [
              /* @__PURE__ */ jsx(IconSlot2, {
                "aria-hidden": true,
                children: /* @__PURE__ */ jsx("span", {
                  className: "size-1 rounded-full bg-muted-foreground"
                })
              }),
              /* @__PURE__ */ jsx("span", {
                className: "min-w-0 wrap-anywhere",
                children: item
              })
            ]
          }, item))
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex min-h-control flex-wrap items-center justify-end gap-2",
        children: scope === "pending" && onGrant ? /* @__PURE__ */ jsxs(Fragment, {
          children: [
            /* @__PURE__ */ jsxs(Button2, {
              type: "button",
              onClick: () => onGrant("denied"),
              variant: "outline",
              children: [
                /* @__PURE__ */ jsx(XIcon, {
                  "aria-hidden": "true",
                  "data-icon": "inline-start"
                }),
                "Deny"
              ]
            }),
            /* @__PURE__ */ jsxs(Button2, {
              type: "button",
              onClick: () => onGrant("session"),
              variant: "outline",
              children: [
                /* @__PURE__ */ jsx(CheckIcon, {
                  "aria-hidden": "true",
                  "data-icon": "inline-start"
                }),
                "This session"
              ]
            }),
            /* @__PURE__ */ jsxs(Button2, {
              type: "button",
              onClick: () => onGrant("always"),
              variant: "default",
              children: [
                /* @__PURE__ */ jsx(CheckIcon, {
                  "aria-hidden": "true",
                  "data-icon": "inline-start"
                }),
                "Always"
              ]
            })
          ]
        }) : /* @__PURE__ */ jsx(Badge2, {
          variant: "secondary",
          ref: scope === "pending" ? undefined : receiptRef,
          tabIndex: scope === "pending" ? undefined : -1,
          className: "fade-in animate-in duration-300 outline-none",
          children: scope === "pending" || scope === "denied" ? scope : `granted · ${scope}`
        }, scope)
      })
    ]
  });
}

export { PermissionGrant2 };
