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
  useReceiptFocus
} from "./chunk-vxvaaptq.js";
import {
  paper,
  mono
} from "./chunk-4yssm9ne.js";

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
    className: cn2(cn2(paper, "flex w-full max-w-sm flex-col gap-3.5 rounded-md p-4"), className),
    ...props,
    ...focusHandlers,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-start gap-2.5",
        children: [
          /* @__PURE__ */ jsx(RowIcon, {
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
            className: cn2(mono, "text-muted-foreground"),
            children: "this grants"
          }),
          reach.map((item) => /* @__PURE__ */ jsxs("span", {
            className: "text-muted-foreground flex items-start gap-1.5 text-sm",
            children: [
              /* @__PURE__ */ jsx(RowIcon, {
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
        children: scope === "pending" ? onGrant ? /* @__PURE__ */ jsxs(Fragment, {
          children: [
            /* @__PURE__ */ jsxs(Button2, {
              type: "button",
              onClick: () => onGrant("denied"),
              variant: "ghost",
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
              variant: "ghost",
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
        }) : /* @__PURE__ */ jsx("span", {
          className: cn2("bg-secondary", mono, "fade-in animate-in text-muted-foreground rounded-sm px-2.5 py-1.5 duration-300"),
          children: "pending"
        }, scope) : /* @__PURE__ */ jsx("span", {
          ref: receiptRef,
          tabIndex: -1,
          className: cn2("bg-secondary", mono, "fade-in animate-in text-muted-foreground rounded-sm px-2.5 py-1.5 duration-300"),
          children: scope === "denied" ? "denied" : `granted · ${scope}`
        }, scope)
      })
    ]
  });
}

export { PermissionGrant2 };
