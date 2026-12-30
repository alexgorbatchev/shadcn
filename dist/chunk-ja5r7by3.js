import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  useDensity
} from "./chunk-rjjwytbx.js";
import {
  Button2
} from "./chunk-9b8pb1x0.js";
import {
  IconSlot2
} from "./chunk-hf8tp1xr.js";
import {
  IconText2
} from "./chunk-z3wcfch9.js";
import {
  useReceiptFocus
} from "./chunk-vxvaaptq.js";
import {
  TaskStateIcon2
} from "./chunk-k1dgxhqh.js";
import {
  card
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ApprovalCard.tsx
import { useId } from "react";
import { CheckCheckIcon, CheckIcon, TerminalIcon, TimerIcon, XIcon } from "lucide-react";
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
  onAllowForSession,
  onAlwaysAllow,
  onDeny,
  allowOnceLabel = "Allow once",
  allowForSessionLabel = "Allow for session",
  alwaysAllowLabel = "Always allow",
  denyLabel = "Deny",
  statusLabel,
  ...props
}) {
  const titleId = useId();
  const descriptionId = useId();
  const isTouch = useDensity() === "touch";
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
    className: cn2(card, "@container max-w-sm gap-3"),
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-start gap-2",
        children: [
          /* @__PURE__ */ jsx(IconSlot2, {
            text: "base",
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
                className: "text-base font-medium",
                children: title
              }),
              state === "request" && /* @__PURE__ */ jsx("p", {
                className: "text-sm text-muted-foreground",
                children: subtitle
              })
            ]
          })
        ]
      }),
      description ? /* @__PURE__ */ jsx("p", {
        id: descriptionId,
        className: "text-sm",
        children: description
      }) : null,
      command ? /* @__PURE__ */ jsx("pre", {
        className: "rounded-sm border border-border bg-secondary p-2 text-sm whitespace-pre-wrap break-words",
        children: command
      }) : null,
      details?.length ? /* @__PURE__ */ jsx("dl", {
        className: "flex flex-col gap-1 rounded-sm border border-border bg-secondary p-2",
        children: details.map((detail, index) => /* @__PURE__ */ jsxs("div", {
          className: "grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-2 text-sm",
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
        className: state === "request" ? cn2("grid gap-2 @min-[20rem]:justify-end", isTouch ? "@min-[20rem]:flex @min-[20rem]:flex-wrap" : "@min-[20rem]:grid-flow-col") : "flex min-h-5 items-center justify-end",
        children: state === "request" ? /* @__PURE__ */ jsxs(Fragment, {
          children: [
            onDeny ? /* @__PURE__ */ jsx(Button2, {
              variant: "outline",
              size: "content",
              align: "start",
              onClick: onDeny,
              children: /* @__PURE__ */ jsx(IconText2, {
                startEnhancer: /* @__PURE__ */ jsx(XIcon, {
                  "aria-hidden": "true"
                }),
                children: denyLabel
              })
            }) : null,
            onAlwaysAllow ? /* @__PURE__ */ jsx(Button2, {
              variant: "outline",
              size: "content",
              align: "start",
              onClick: onAlwaysAllow,
              children: /* @__PURE__ */ jsx(IconText2, {
                startEnhancer: /* @__PURE__ */ jsx(CheckCheckIcon, {
                  "aria-hidden": "true"
                }),
                children: alwaysAllowLabel
              })
            }) : null,
            onAllowForSession ? /* @__PURE__ */ jsx(Button2, {
              variant: "outline",
              size: "content",
              align: "start",
              onClick: onAllowForSession,
              children: /* @__PURE__ */ jsx(IconText2, {
                startEnhancer: /* @__PURE__ */ jsx(TimerIcon, {
                  "aria-hidden": "true"
                }),
                children: allowForSessionLabel
              })
            }) : null,
            onAllowOnce ? /* @__PURE__ */ jsx(Button2, {
              variant: variant === "destructive" ? "destructive" : "default",
              size: "content",
              align: "start",
              onClick: onAllowOnce,
              children: /* @__PURE__ */ jsx(IconText2, {
                startEnhancer: /* @__PURE__ */ jsx(CheckIcon, {
                  "aria-hidden": "true"
                }),
                children: allowOnceLabel
              })
            }) : null
          ]
        }) : /* @__PURE__ */ jsxs("div", {
          ref: receiptRef,
          tabIndex: -1,
          role: "status",
          className: "flex items-start gap-2 text-sm text-muted-foreground outline-none",
          children: [
            /* @__PURE__ */ jsx(IconSlot2, {
              children: state === "denied" ? /* @__PURE__ */ jsx(XIcon, {
                "aria-hidden": "true",
                className: "size-4"
              }) : /* @__PURE__ */ jsx(TaskStateIcon2, {
                state: state === "running" ? "working" : "done"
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
