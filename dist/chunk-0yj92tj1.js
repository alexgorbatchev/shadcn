import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  diffLineVariants2,
  diffLineTextVariants2,
  DiffViewerText
} from "./chunk-96hgs4zw.js";

// src/components/assistant-ui/elements/DiffViewerLine.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function DiffViewerLine2({
  line,
  showLineNumbers = true,
  tokens,
  className,
  ...props
}) {
  const indicator = line.type === "add" ? "+" : line.type === "del" ? "-" : line.type === "marker" ? "" : " ";
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "DiffViewerLine",
    "data-slot": "diff-viewer-line",
    "data-type": line.type,
    className: cn2(diffLineVariants2({ type: line.type }), className),
    ...props,
    children: [
      showLineNumbers && /* @__PURE__ */ jsx("span", {
        "data-slot": "diff-viewer-line-number",
        className: cn2("w-10 shrink-0 px-2 text-end tabular-nums select-none", diffLineTextVariants2({ type: line.type })),
        children: line.type === "marker" ? "" : line.type === "del" ? line.oldLineNumber : line.type === "add" ? line.newLineNumber : line.oldLineNumber
      }),
      /* @__PURE__ */ jsx("span", {
        "data-slot": "diff-viewer-indicator",
        className: cn2("w-6 shrink-0 text-center select-none", diffLineTextVariants2({ type: line.type })),
        children: indicator
      }),
      /* @__PURE__ */ jsx(DiffViewerText, {
        line,
        tokens
      })
    ]
  });
}

export { DiffViewerLine2 };
