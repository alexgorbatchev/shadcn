import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  DiffViewerStats2
} from "./chunk-nj5s37pc.js";
import {
  IconSlot2
} from "./chunk-hf8tp1xr.js";
import {
  take
} from "./chunk-v8ks0cfq.js";
import {
  card,
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/FileTree.tsx
import { FileIcon, FolderOpenIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function FileTree2({
  nodes,
  visibleCount,
  totalAdditions,
  totalDeletions,
  ...props
}) {
  const files = nodes.filter((node) => node.kind === "file").length;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "FileTree",
    "data-slot": "file-tree",
    "data-scroll": "none",
    className: cn2(card, "max-w-sm gap-2"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center justify-between gap-2",
        children: [
          /* @__PURE__ */ jsxs("span", {
            className: "min-w-0 truncate text-base font-medium",
            children: [
              files,
              " files changed"
            ]
          }),
          /* @__PURE__ */ jsx(DiffViewerStats2, {
            additions: totalAdditions,
            deletions: totalDeletions
          })
        ]
      }),
      /* @__PURE__ */ jsx("ul", {
        "aria-label": "Changed files",
        className: "grid list-none grid-cols-[minmax(0,1fr)_auto_auto] gap-control-gap",
        children: take(nodes, visibleCount).map(({ path, name, kind, depth, additions, deletions }) => {
          const Icon = kind === "folder" ? FolderOpenIcon : FileIcon;
          return /* @__PURE__ */ jsxs("li", {
            className: "col-span-3 grid grid-cols-subgrid items-start text-sm",
            children: [
              /* @__PURE__ */ jsxs("div", {
                className: "flex min-w-0 items-start gap-control-gap",
                style: { paddingInlineStart: `${Math.max(0, depth)}em` },
                children: [
                  /* @__PURE__ */ jsx(IconSlot2, {
                    children: /* @__PURE__ */ jsx(Icon, {
                      "aria-hidden": "true",
                      className: "size-4"
                    })
                  }),
                  /* @__PURE__ */ jsx("span", {
                    className: "min-w-0 truncate",
                    children: name
                  })
                ]
              }),
              kind === "file" && additions ? /* @__PURE__ */ jsxs("span", {
                className: cn2(mono, "col-start-2 text-end tabular-nums text-success"),
                children: [
                  "+",
                  additions
                ]
              }) : null,
              kind === "file" && deletions ? /* @__PURE__ */ jsxs("span", {
                className: cn2(mono, "col-start-3 text-end tabular-nums text-destructive"),
                children: [
                  "−",
                  deletions
                ]
              }) : null
            ]
          }, path);
        })
      })
    ]
  });
}

export { FileTree2 };
