import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Button2
} from "./chunk-x6tgqrw6.js";
import {
  DiffViewerFileBadge2
} from "./chunk-3w2p9ae6.js";
import {
  DiffViewerStats2
} from "./chunk-m16ess8b.js";
import {
  useCopyToClipboard
} from "./chunk-z2k223mk.js";

// src/components/assistant-ui/elements/DiffViewerHeader.tsx
import { CheckIcon, CopyIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function DiffViewerHeader2({
  oldName,
  newName,
  additions = 0,
  deletions = 0,
  showIcon = false,
  showStats = true,
  copyText,
  copyable = true,
  className,
  ...props
}) {
  const { isCopied, copyToClipboard } = useCopyToClipboard({
    copiedDuration: 1500
  });
  if (!oldName && !newName)
    return null;
  const displayName = newName || oldName;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "DiffViewerHeader",
    "data-slot": "diff-viewer-header",
    className: cn2("border-frame-edge text-muted-foreground flex min-h-control-lg items-center gap-control-gap border-b px-control-x text-xs font-medium tracking-wide", className),
    ...props,
    children: [
      showIcon && /* @__PURE__ */ jsx(DiffViewerFileBadge2, {
        filename: displayName
      }),
      /* @__PURE__ */ jsx("span", {
        className: "min-w-0 flex-1 truncate",
        children: oldName && newName && oldName !== newName ? /* @__PURE__ */ jsxs(Fragment, {
          children: [
            /* @__PURE__ */ jsx("span", {
              className: "text-muted-foreground",
              children: oldName
            }),
            /* @__PURE__ */ jsx("span", {
              className: "text-muted-foreground",
              children: " → "
            }),
            /* @__PURE__ */ jsx("span", {
              className: "text-foreground",
              children: newName
            })
          ]
        }) : displayName
      }),
      showStats && (additions > 0 || deletions > 0) && /* @__PURE__ */ jsx(DiffViewerStats2, {
        additions,
        deletions
      }),
      copyable && copyText && /* @__PURE__ */ jsx(Button2, {
        type: "button",
        "aria-label": `Copy diff of ${displayName}`,
        onClick: () => copyToClipboard(copyText),
        variant: "ghost",
        size: "icon-sm",
        children: isCopied ? /* @__PURE__ */ jsx(CheckIcon, {
          "aria-hidden": "true"
        }) : /* @__PURE__ */ jsx(CopyIcon, {
          "aria-hidden": "true"
        })
      })
    ]
  });
}

export { DiffViewerHeader2 };
