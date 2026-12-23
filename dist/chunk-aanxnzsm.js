import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Card2,
  CardContent2
} from "./chunk-7r7g1s26.js";
import {
  take
} from "./chunk-v8ks0cfq.js";
import {
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/FlowGraph.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var COL_W = 96;
var ROW_H = 58;
var NODE_W = 78;
var NODE_H = 30;
function FlowGraph2({ nodes, edges, visibleCount, ...props }) {
  const shown = take(nodes, visibleCount);
  const shownIds = new Set(shown.map((node) => node.id));
  const columns = Math.max(0, ...nodes.map((node) => node.column)) + 1;
  const rows = Math.max(0, ...nodes.map((node) => node.row)) + 1;
  const width = (columns - 1) * COL_W + NODE_W;
  const height = (rows - 1) * ROW_H + NODE_H;
  const center = (node) => ({
    x: node.column * COL_W + NODE_W / 2,
    y: node.row * ROW_H + NODE_H / 2
  });
  return /* @__PURE__ */ jsx(Card2, {
    "data-testid": "FlowGraph",
    className: "w-full max-w-md",
    ...props,
    children: /* @__PURE__ */ jsx(CardContent2, {
      className: "overflow-x-auto",
      children: /* @__PURE__ */ jsxs("ol", {
        "aria-label": "Workflow nodes",
        className: "relative list-none",
        style: { width, height, minWidth: width },
        children: [
          /* @__PURE__ */ jsx("svg", {
            "aria-hidden": true,
            className: "absolute inset-0 overflow-visible",
            width,
            height,
            children: edges.map((edge) => {
              const from = nodes.find((node) => node.id === edge.from);
              const to = nodes.find((node) => node.id === edge.to);
              if (!from || !to)
                return null;
              const live = shownIds.has(edge.from) && shownIds.has(edge.to);
              const a = center(from);
              const b = center(to);
              const midX = (a.x + b.x) / 2;
              return /* @__PURE__ */ jsx("path", {
                d: `M ${a.x + NODE_W / 2} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${b.x - NODE_W / 2} ${b.y}`,
                fill: "none",
                strokeWidth: "1.5",
                className: cn2("transition-opacity duration-500 motion-reduce:transition-none", live ? "stroke-foreground/20" : "stroke-foreground/5")
              }, `${edge.from}-${edge.to}`);
            })
          }),
          shown.map((node) => /* @__PURE__ */ jsx("li", {
            "aria-label": `${node.label}: ${node.state}`,
            className: cn2("fade-in animate-in fill-mode-both absolute flex items-center justify-center rounded-md border text-center text-[11.5px] leading-tight duration-300", node.state === "done" && "border-foreground/10 bg-foreground/[0.04] text-muted-foreground", node.state === "active" && "text-foreground/90 border-primary/30 bg-primary/10 border-primary/30", node.state === "pending" && "border-border text-muted-foreground border-dashed"),
            style: {
              left: node.column * COL_W,
              top: node.row * ROW_H,
              width: NODE_W,
              height: NODE_H
            },
            children: /* @__PURE__ */ jsx("span", {
              className: cn2(mono, "px-2"),
              children: node.label
            })
          }, node.id))
        ]
      })
    })
  });
}

export { FlowGraph2 };
