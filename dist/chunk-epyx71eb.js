import {
  Button2
} from "./chunk-j96rq7kq.js";
import {
  useReceiptFocus
} from "./chunk-vxvaaptq.js";
import {
  RowIcon
} from "./chunk-e1zc67xj.js";

// src/components/assistant-ui/elements/ApprovalCard.tsx
import { useId } from "react";
import { CheckCheckIcon, CheckIcon, Loader2Icon, TerminalIcon, XIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var receiptText = {
  running: "Approved, running",
  done: "Finished",
  denied: "Denied"
};
function ApprovalCard2({
  state,
  title,
  subtitle,
  command,
  description,
  details,
  variant = "default",
  icon,
  onAllowOnce,
  onAlwaysAllow,
  onDeny,
  allowOnceLabel = "Allow once",
  alwaysAllowLabel = "Always allow",
  denyLabel = "Deny",
  statusLabel,
  ...props
}) {
  const titleId = useId();
  const descriptionId = useId();
  const { receiptRef, focusHandlers } = useReceiptFocus(props);
  return /* @__PURE__ */ jsxs("div", {
    ...props,
    ...focusHandlers,
    role: "group",
    "data-testid": "ApprovalCard",
    "data-slot": "approval-card",
    "data-scroll": "none",
    "data-variant": variant,
    "aria-labelledby": titleId,
    "aria-describedby": description ? descriptionId : undefined,
    className: "flex w-full max-w-sm flex-col gap-2 rounded-md border border-frame-edge bg-card p-2 text-card-foreground shadow-frame",
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-start gap-2",
        children: [
          /* @__PURE__ */ jsx(RowIcon, {
            text: "lg",
            children: icon ?? /* @__PURE__ */ jsx(TerminalIcon, {
              "aria-hidden": "true",
              className: variant === "destructive" ? "size-4 text-destructive" : "size-4"
            })
          }),
          /* @__PURE__ */ jsxs("div", {
            className: "flex min-w-0 flex-col",
            children: [
              /* @__PURE__ */ jsx("p", {
                id: titleId,
                className: "text-lg font-medium",
                children: title
              }),
              /* @__PURE__ */ jsx("p", {
                className: "text-sm text-muted-foreground",
                children: subtitle
              })
            ]
          })
        ]
      }),
      description ? /* @__PURE__ */ jsx("p", {
        id: descriptionId,
        className: "text-base",
        children: description
      }) : null,
      command ? /* @__PURE__ */ jsx("pre", {
        className: "rounded-sm border border-border bg-secondary p-2 text-base whitespace-pre-wrap break-words",
        children: command
      }) : null,
      details?.length ? /* @__PURE__ */ jsx("dl", {
        className: "flex flex-col gap-1 rounded-sm border border-border bg-secondary p-2",
        children: details.map((detail, index) => /* @__PURE__ */ jsxs("div", {
          className: "grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-2 text-base",
          children: [
            /* @__PURE__ */ jsx("dt", {
              className: "text-muted-foreground",
              children: detail.label
            }),
            /* @__PURE__ */ jsx("dd", {
              className: "break-words",
              children: detail.value
            })
          ]
        }, `${detail.label}-${index}`))
      }) : null,
      /* @__PURE__ */ jsx("div", {
        className: "flex min-h-5 flex-wrap items-center justify-end gap-1",
        children: state === "request" ? /* @__PURE__ */ jsxs(Fragment, {
          children: [
            onDeny ? /* @__PURE__ */ jsxs(Button2, {
              variant: "ghost",
              onClick: onDeny,
              children: [
                /* @__PURE__ */ jsx(XIcon, {
                  "aria-hidden": "true",
                  "data-icon": "inline-start"
                }),
                denyLabel
              ]
            }) : null,
            onAlwaysAllow ? /* @__PURE__ */ jsxs(Button2, {
              variant: "outline",
              onClick: onAlwaysAllow,
              children: [
                /* @__PURE__ */ jsx(CheckCheckIcon, {
                  "aria-hidden": "true",
                  "data-icon": "inline-start"
                }),
                alwaysAllowLabel
              ]
            }) : null,
            onAllowOnce ? /* @__PURE__ */ jsxs(Button2, {
              variant: variant === "destructive" ? "destructive" : "default",
              onClick: onAllowOnce,
              children: [
                /* @__PURE__ */ jsx(CheckIcon, {
                  "aria-hidden": "true",
                  "data-icon": "inline-start"
                }),
                allowOnceLabel
              ]
            }) : null
          ]
        }) : /* @__PURE__ */ jsxs("div", {
          ref: receiptRef,
          tabIndex: -1,
          role: "status",
          className: "flex items-start gap-1 text-base text-muted-foreground",
          children: [
            /* @__PURE__ */ jsx(RowIcon, {
              children: state === "running" ? /* @__PURE__ */ jsx(Loader2Icon, {
                "aria-hidden": "true",
                className: "size-4 animate-spin motion-reduce:animate-none"
              }) : state === "denied" ? /* @__PURE__ */ jsx(XIcon, {
                "aria-hidden": "true",
                className: "size-4"
              }) : /* @__PURE__ */ jsx(CheckIcon, {
                "aria-hidden": "true",
                className: "size-4 text-success"
              })
            }),
            /* @__PURE__ */ jsx("span", {
              className: "min-w-0 break-words",
              children: statusLabel ?? receiptText[state]
            })
          ]
        }, state)
      })
    ]
  });
}

export { ApprovalCard2 };
