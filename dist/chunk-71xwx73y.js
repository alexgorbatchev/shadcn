import {
  Card2,
  CardHeader2,
  CardTitle2,
  CardDescription2,
  CardContent2
} from "./chunk-7r7g1s26.js";
import {
  take
} from "./chunk-v8ks0cfq.js";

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
  return /* @__PURE__ */ jsxs(Card2, {
    "data-testid": "FileTree",
    className: "w-full max-w-sm",
    ...props,
    children: [
      /* @__PURE__ */ jsxs(CardHeader2, {
        children: [
          /* @__PURE__ */ jsxs(CardTitle2, {
            children: [
              files,
              " files changed"
            ]
          }),
          /* @__PURE__ */ jsxs(CardDescription2, {
            children: [
              /* @__PURE__ */ jsxs("span", {
                className: "text-success",
                children: [
                  "+",
                  totalAdditions
                ]
              }),
              " ",
              /* @__PURE__ */ jsxs("span", {
                className: "text-destructive",
                children: [
                  "−",
                  totalDeletions
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx(CardContent2, {
        children: /* @__PURE__ */ jsx("ul", {
          "aria-label": "Changed files",
          className: "flex list-none flex-col gap-control-gap",
          children: take(nodes, visibleCount).map((node) => /* @__PURE__ */ jsxs("li", {
            className: "flex items-center gap-control-gap text-sm",
            style: { paddingInlineStart: `${Math.max(0, node.depth)}em` },
            children: [
              node.kind === "folder" ? /* @__PURE__ */ jsx(FolderOpenIcon, {
                "aria-hidden": "true",
                className: "size-4 shrink-0"
              }) : /* @__PURE__ */ jsx(FileIcon, {
                "aria-hidden": "true",
                className: "size-4 shrink-0"
              }),
              /* @__PURE__ */ jsx("span", {
                className: "min-w-0 flex-1 truncate",
                children: node.name
              }),
              node.kind === "file" && /* @__PURE__ */ jsxs("span", {
                className: "shrink-0 tabular-nums",
                children: [
                  node.additions ? /* @__PURE__ */ jsxs("span", {
                    className: "text-success",
                    children: [
                      "+",
                      node.additions
                    ]
                  }) : null,
                  " ",
                  node.deletions ? /* @__PURE__ */ jsxs("span", {
                    className: "text-destructive",
                    children: [
                      "−",
                      node.deletions
                    ]
                  }) : null
                ]
              })
            ]
          }, node.path))
        })
      })
    ]
  });
}

export { FileTree2 };
