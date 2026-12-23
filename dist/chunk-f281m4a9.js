import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  take
} from "./chunk-v8ks0cfq.js";
import {
  paper,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/SpecSheet.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function SpecSheet2({ title, subtitle, rows, visibleCount, className, ...props }) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "SpecSheet",
    "data-slot": "spec-sheet",
    "data-scroll": "none",
    className: cn2(cn2(paper, "flex w-full max-w-sm flex-col gap-3 rounded-md p-4"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-0.5",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-base font-medium",
            children: title
          }),
          subtitle && /* @__PURE__ */ jsx("span", {
            className: "text-muted-foreground text-sm",
            children: subtitle
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex flex-col",
        children: take(rows, visibleCount).map((row) => /* @__PURE__ */ jsxs("div", {
          className: "border-foreground/[0.06] fade-in animate-in fill-mode-both flex items-baseline gap-3 border-t py-1.5 duration-300 first:border-t-0 first:pt-0",
          children: [
            /* @__PURE__ */ jsx("span", {
              className: cn2(mono, "text-muted-foreground w-24 shrink-0"),
              children: row.label
            }),
            /* @__PURE__ */ jsx("span", {
              className: cn2("min-w-0 flex-1 text-end text-base tabular-nums", row.emphasis ? "text-foreground font-medium" : "text-muted-foreground"),
              children: row.value
            })
          ]
        }, row.label))
      })
    ]
  });
}

export { SpecSheet2 };
