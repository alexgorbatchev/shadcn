import {
  Alert2,
  AlertTitle2,
  AlertDescription2,
  AlertActions2
} from "./chunk-yqdcvk8k.js";
import {
  Button2
} from "./chunk-fm5bxy14.js";

// src/components/ErrorAlert.tsx
import { CircleAlertIcon, RotateCcwIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ErrorAlert2({
  title,
  children,
  onRetry,
  isRetrying = false,
  retryLabel = "Try again",
  density,
  ...props
}) {
  return /* @__PURE__ */ jsxs(Alert2, {
    ...props,
    density,
    variant: "destructive",
    children: [
      /* @__PURE__ */ jsx(CircleAlertIcon, {
        "aria-hidden": "true"
      }),
      /* @__PURE__ */ jsx(AlertTitle2, {
        children: title
      }),
      children != null && /* @__PURE__ */ jsx(AlertDescription2, {
        children
      }),
      onRetry && /* @__PURE__ */ jsx(AlertActions2, {
        children: /* @__PURE__ */ jsxs(Button2, {
          variant: "outline",
          size: "sm",
          density,
          loading: isRetrying,
          onClick: onRetry,
          children: [
            /* @__PURE__ */ jsx(RotateCcwIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }),
            retryLabel
          ]
        })
      })
    ]
  });
}

export { ErrorAlert2 };
