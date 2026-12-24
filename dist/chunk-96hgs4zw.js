import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/assistant-ui/utils/diffViewer/constants.ts
import { cva } from "class-variance-authority";
var diffViewerVariants2 = cva("overflow-hidden rounded-md font-mono leading-relaxed [font-variant-ligatures:none]", {
  variants: {
    variant: {
      default: "border border-frame-edge bg-card text-card-foreground shadow-frame",
      ghost: "bg-transparent",
      muted: "border border-frame-edge bg-muted text-foreground"
    },
    size: { sm: "text-xs", default: "text-sm", lg: "text-base" }
  },
  defaultVariants: { variant: "default", size: "default" }
});
var diffLineVariants2 = cva("flex", {
  variants: {
    type: {
      add: "border-s-2 border-success bg-success/10 text-foreground",
      del: "border-s-2 border-destructive bg-destructive/10 text-foreground",
      normal: "border-s-2 border-transparent",
      marker: "border-s-2 border-transparent text-muted-foreground",
      empty: "border-s-2 border-transparent"
    }
  },
  defaultVariants: { type: "normal" }
});
var diffLineTextVariants2 = cva("", {
  variants: {
    type: {
      add: "text-foreground",
      del: "text-foreground",
      normal: "text-muted-foreground",
      marker: "text-muted-foreground",
      empty: ""
    }
  },
  defaultVariants: { type: "normal" }
});

// src/components/assistant-ui/elements/DiffViewerText.tsx
import { jsx } from "react/jsx-runtime";
function DiffViewerText({ line, tokens, className, ...props }) {
  const lineTokens = line ? tokens?.get(line) : undefined;
  const content = lineTokens ? lineTokens.map((token) => /* @__PURE__ */ jsx("span", {
    style: { color: token.color },
    children: token.content
  }, token.offset)) : line?.content ?? "";
  return /* @__PURE__ */ jsx("code", {
    "data-testid": "DiffViewerText",
    className: cn2("min-w-0 flex-1 pe-panel-sm wrap-anywhere whitespace-pre-wrap", className),
    ...props,
    children: line?.type === "add" ? /* @__PURE__ */ jsx("ins", {
      className: "no-underline",
      children: content
    }) : line?.type === "del" ? /* @__PURE__ */ jsx("del", {
      className: "no-underline",
      children: content
    }) : content
  });
}

export { diffViewerVariants2, diffLineVariants2, diffLineTextVariants2, DiffViewerText };
