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
  field,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/ToolError.tsx
import { AlertCircleIcon, Loader2Icon, RotateCcwIcon, SkipForwardIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ToolError2({
  name,
  target,
  message,
  attempt,
  maxAttempts,
  retrying,
  onRetry,
  onSkip,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ToolError",
    "data-slot": "tool-error",
    className: cn2(cn2(paper, "flex w-full max-w-sm flex-col gap-3 rounded-md p-3.5"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-baseline gap-2.5",
        children: [
          /* @__PURE__ */ jsx(RowIcon, {
            text: "base",
            children: /* @__PURE__ */ jsx(AlertCircleIcon, {
              "aria-hidden": "true",
              className: "size-4 text-destructive"
            })
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground min-w-0 wrap-anywhere"),
            children: name
          }),
          /* @__PURE__ */ jsx("span", {
            className: "text-foreground min-w-0 flex-1 truncate text-base",
            children: target
          }),
          /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
            children: [
              attempt,
              "/",
              maxAttempts
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: cn2(field, "rounded-md px-3 py-2 font-mono text-[11px] leading-relaxed break-words text-destructive"),
        children: message
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center justify-end gap-2",
        children: [
          /* @__PURE__ */ jsxs(Button2, {
            type: "button",
            onClick: onSkip,
            disabled: !onSkip,
            variant: "ghost",
            children: [
              /* @__PURE__ */ jsx(SkipForwardIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start",
                className: "rtl:rotate-180"
              }),
              "Skip"
            ]
          }),
          /* @__PURE__ */ jsxs(Button2, {
            type: "button",
            onClick: onRetry,
            disabled: retrying,
            variant: "ghost",
            children: [
              retrying ? /* @__PURE__ */ jsx(Loader2Icon, {
                "aria-hidden": "true",
                "data-icon": "inline-start",
                className: cn2("animate-spin motion-reduce:animate-none")
              }) : /* @__PURE__ */ jsx(RotateCcwIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }),
              retrying ? "Retrying" : "Retry"
            ]
          })
        ]
      })
    ]
  });
}

export { ToolError2 };
