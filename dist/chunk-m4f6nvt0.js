import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  diffLineVariants2,
  diffLineTextVariants2,
  DiffViewerText
} from "./chunk-96hgs4zw.js";

// src/components/assistant-ui/elements/DiffViewerSplitLine.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function DiffViewerSplitLine2({
  pair,
  showLineNumbers = true,
  tokens,
  className,
  ...props
}) {
  const { left, right } = pair;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "DiffViewerSplitLine",
    "data-slot": "diff-viewer-split-line",
    className: cn2("flex", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        "data-slot": "diff-viewer-split-left",
        "data-type": left?.type ?? "empty",
        className: cn2("flex w-1/2", diffLineVariants2({ type: left?.type ?? "empty" }), "border-e border-e-border"),
        children: [
          showLineNumbers && /* @__PURE__ */ jsx("span", {
            "data-slot": "diff-viewer-line-number",
            className: cn2("w-10 shrink-0 px-2 text-end tabular-nums select-none", diffLineTextVariants2({ type: left?.type ?? "empty" })),
            children: left?.oldLineNumber ?? ""
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2("w-6 shrink-0 text-center select-none", diffLineTextVariants2({ type: left?.type ?? "empty" })),
            children: left ? left.type === "del" ? "-" : left.type === "marker" ? "" : " " : ""
          }),
          /* @__PURE__ */ jsx(DiffViewerText, {
            line: left,
            tokens
          })
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        "data-slot": "diff-viewer-split-right",
        "data-type": right?.type ?? "empty",
        className: cn2("flex w-1/2", diffLineVariants2({ type: right?.type ?? "empty" })),
        children: [
          showLineNumbers && /* @__PURE__ */ jsx("span", {
            "data-slot": "diff-viewer-line-number",
            className: cn2("w-10 shrink-0 px-2 text-end tabular-nums select-none", diffLineTextVariants2({ type: right?.type ?? "empty" })),
            children: right?.newLineNumber ?? ""
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2("w-6 shrink-0 text-center select-none", diffLineTextVariants2({ type: right?.type ?? "empty" })),
            children: right ? right.type === "add" ? "+" : right.type === "marker" ? "" : " " : ""
          }),
          /* @__PURE__ */ jsx(DiffViewerText, {
            line: right,
            tokens
          })
        ]
      })
    ]
  });
}

export { DiffViewerSplitLine2 };
