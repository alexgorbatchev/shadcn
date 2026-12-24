import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  take
} from "./chunk-v8ks0cfq.js";
import {
  card
} from "./chunk-fw9zexth.js";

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
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "FlowGraph",
    "data-slot": "flow-graph",
    "data-scroll": "none",
    className: cn2(card, "max-w-md"),
    ...props,
    children: /* @__PURE__ */ jsx("div", {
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
                className: cn2("stroke-input transition-opacity duration-500 motion-reduce:transition-none", !live && "opacity-0")
              }, `${edge.from}-${edge.to}`);
            })
          }),
          shown.map((node) => /* @__PURE__ */ jsx("li", {
            "aria-label": `${node.label}: ${node.state}`,
            className: cn2("fade-in animate-in fill-mode-both absolute flex items-center justify-center rounded-sm border text-center leading-tight duration-300", node.state === "done" && "border-input bg-secondary text-foreground", node.state === "active" && "border-primary bg-primary/10 text-foreground", node.state === "pending" && "border-dashed border-input text-muted-foreground"),
            style: {
              left: node.column * COL_W,
              top: node.row * ROW_H,
              width: NODE_W,
              height: NODE_H
            },
            children: /* @__PURE__ */ jsx("span", {
              className: "truncate px-2 text-sm",
              children: node.label
            })
          }, node.id))
        ]
      })
    })
  });
}

export { FlowGraph2 };
