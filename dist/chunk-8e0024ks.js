import {
  Tooltip2,
  TooltipTrigger2,
  TooltipContent2,
  Button2
} from "./chunk-yscdz662.js";

// src/components/CopyButton.tsx
import { CheckIcon, CircleAlertIcon, CopyIcon } from "lucide-react";

// src/hooks/useCopy.ts
import { useCallback, useEffect, useRef, useState } from "react";
function useCopy2({ copiedDuration = 3000 } = {}) {
  const [status, setStatus] = useState("idle");
  const timer = useRef(undefined);
  const attempt = useRef(0);
  useEffect(() => () => {
    attempt.current += 1;
    clearTimeout(timer.current);
  }, []);
  const copy = useCallback(async (text) => {
    attempt.current += 1;
    const current = attempt.current;
    let isCopied = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      isCopied = false;
    }
    if (current !== attempt.current)
      return isCopied;
    clearTimeout(timer.current);
    setStatus(isCopied ? "copied" : "failed");
    if (isCopied)
      timer.current = setTimeout(() => setStatus("idle"), copiedDuration);
    return isCopied;
  }, [copiedDuration]);
  return { status, copy };
}

// src/components/CopyButton.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function CopyButton2({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  failedLabel = "Copy failed",
  failedIcon = CircleAlertIcon,
  tooltipSide,
  onCopy,
  variant = "outline",
  size,
  ...props
}) {
  const { status, copy } = useCopy2();
  const icons = { idle: CopyIcon, copied: CheckIcon, failed: failedIcon };
  const Icon = icons[status];
  const labels = { idle: label, copied: copiedLabel, failed: failedLabel };
  const isIconOnly = size?.startsWith("icon") ?? false;
  const button = /* @__PURE__ */ jsxs(Button2, {
    "data-copy-status": status,
    "aria-label": isIconOnly ? label : undefined,
    ...props,
    variant,
    size,
    onClick: () => {
      copy(typeof value === "function" ? value() : value).then(onCopy);
    },
    children: [
      /* @__PURE__ */ jsx(Icon, {
        "aria-hidden": "true",
        "data-icon": isIconOnly ? undefined : "inline-start"
      }),
      isIconOnly ? null : labels[status]
    ]
  });
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [
      isIconOnly ? /* @__PURE__ */ jsxs(Tooltip2, {
        children: [
          /* @__PURE__ */ jsx(TooltipTrigger2, {
            render: button,
            closeOnClick: false
          }),
          /* @__PURE__ */ jsx(TooltipContent2, {
            side: tooltipSide,
            children: labels[status]
          })
        ]
      }) : button,
      /* @__PURE__ */ jsx("span", {
        role: "status",
        className: "sr-only",
        children: status === "idle" ? "" : labels[status]
      })
    ]
  });
}

export { useCopy2, CopyButton2 };
