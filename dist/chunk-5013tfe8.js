import {
  CopyButton2
} from "./chunk-v0yp6ypa.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  DiffViewerFileBadge2
} from "./chunk-3mw7j9bv.js";
import {
  DiffViewerStats2
} from "./chunk-sh61gqcx.js";

// src/components/assistant-ui/elements/DiffViewerHeader.tsx
import { ArrowRightIcon } from "lucide-react";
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
            /* @__PURE__ */ jsx(ArrowRightIcon, {
              role: "img",
              "aria-label": "renamed to",
              className: "mx-1.5 inline size-3 align-middle text-muted-foreground rtl:rotate-180"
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
      copyable && copyText && /* @__PURE__ */ jsx(CopyButton2, {
        value: copyText,
        label: `Copy diff of ${displayName}`,
        variant: "ghost",
        size: "icon-sm"
      })
    ]
  });
}

export { DiffViewerHeader2 };
