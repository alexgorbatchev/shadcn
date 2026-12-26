import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-yscdz662.js";
import {
  ShimmerLabel2
} from "./chunk-3887reqr.js";
import {
  IconSlot2
} from "./chunk-t52zjs20.js";

// src/components/assistant-ui/elements/ErrorState.tsx
import { useId } from "react";
import { CircleAlertIcon, RefreshCwIcon, RotateCcwIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ErrorState2({ title, detail, retrying, onRetry, ...props }) {
  const titleId = useId();
  const detailId = useId();
  if (retrying) {
    return /* @__PURE__ */ jsxs("div", {
      "data-testid": "ErrorState",
      "data-slot": "error-state",
      role: "status",
      className: "flex w-full max-w-sm items-center gap-2 text-sm",
      ...props,
      children: [
        /* @__PURE__ */ jsx(RefreshCwIcon, {
          "aria-hidden": "true",
          className: cn2("size-4", "animate-spin motion-reduce:animate-none")
        }),
        /* @__PURE__ */ jsx(ShimmerLabel2, {
          children: "Retrying"
        })
      ]
    }, "retrying");
  }
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ErrorState",
    "data-slot": "error-state",
    role: "alert",
    "aria-labelledby": titleId,
    "aria-describedby": detailId,
    className: "flex w-full max-w-sm items-start gap-2 rounded-md border border-destructive/30 bg-destructive/10 p-2 text-sm",
    ...props,
    children: [
      /* @__PURE__ */ jsx(IconSlot2, {
        children: /* @__PURE__ */ jsx(CircleAlertIcon, {
          "aria-hidden": "true",
          className: "size-4 text-destructive"
        })
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "min-w-0 flex-1",
        children: [
          /* @__PURE__ */ jsx("p", {
            id: titleId,
            className: "font-medium text-destructive",
            children: title
          }),
          /* @__PURE__ */ jsx("p", {
            id: detailId,
            className: "mt-1 text-sm leading-snug text-muted-foreground",
            children: detail
          })
        ]
      }),
      /* @__PURE__ */ jsxs(Button2, {
        variant: "destructive",
        onClick: onRetry,
        children: [
          /* @__PURE__ */ jsx(RotateCcwIcon, {
            "aria-hidden": "true",
            "data-icon": "inline-start"
          }),
          "Retry"
        ]
      })
    ]
  }, "error");
}

export { ErrorState2 };
