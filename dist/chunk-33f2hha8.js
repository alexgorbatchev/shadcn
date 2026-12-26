import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  IconSlot2
} from "./chunk-kmx549f5.js";
import {
  CopyButton2
} from "./chunk-8e0024ks.js";
import {
  DiffViewerFileBadge2
} from "./chunk-gdksbqe2.js";
import {
  DiffViewerStats2
} from "./chunk-h1mkxbc2.js";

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
  children,
  ...props
}) {
  if (!oldName && !newName)
    return null;
  const displayName = newName || oldName;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "DiffViewerHeader",
    "data-slot": "diff-viewer-header",
    className: cn2("border-frame-edge text-muted-foreground flex min-h-control-lg items-center gap-control-gap border-b px-panel-sm font-mono text-sm font-medium", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex min-w-0 flex-1 items-baseline gap-control-gap",
        children: [
          showIcon && /* @__PURE__ */ jsx(DiffViewerFileBadge2, {
            filename: displayName
          }),
          /* @__PURE__ */ jsx("span", {
            className: "min-w-0 flex-1 truncate text-foreground",
            children: oldName && newName && oldName !== newName ? /* @__PURE__ */ jsxs(Fragment, {
              children: [
                /* @__PURE__ */ jsx("span", {
                  className: "text-muted-foreground",
                  children: oldName
                }),
                /* @__PURE__ */ jsx(IconSlot2, {
                  className: "mx-1.5 w-auto text-muted-foreground",
                  children: /* @__PURE__ */ jsx(ArrowRightIcon, {
                    role: "img",
                    "aria-label": "renamed to",
                    className: "size-3.5 rtl:rotate-180"
                  })
                }),
                newName
              ]
            }) : displayName
          }),
          showStats && (additions > 0 || deletions > 0) && /* @__PURE__ */ jsx(DiffViewerStats2, {
            additions,
            deletions
          }),
          children
        ]
      }),
      copyable && copyText && /* @__PURE__ */ jsx(CopyButton2, {
        value: copyText,
        label: `Copy diff of ${displayName}`,
        hitArea: "large",
        size: "icon-sm"
      })
    ]
  });
}

export { DiffViewerHeader2 };
