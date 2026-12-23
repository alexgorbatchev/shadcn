import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  RowIcon
} from "./chunk-e1zc67xj.js";
import {
  ShimmerLabel2
} from "./chunk-xkx7f1vk.js";
import {
  take
} from "./chunk-v8ks0cfq.js";
import {
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/WebSearch.tsx
import { SearchIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function WebSearch2({
  query,
  results,
  visibleResults,
  searching,
  cycle,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "WebSearch",
    "data-slot": "web-search",
    className: cn2(cn2("flex w-full max-w-sm flex-col gap-2.5"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("span", {
        className: cn2("bg-secondary", "text-muted-foreground inline-flex w-fit max-w-full items-start gap-1.5 rounded-sm px-3 py-1.5 text-sm"),
        children: [
          /* @__PURE__ */ jsx(RowIcon, {
            children: /* @__PURE__ */ jsx(SearchIcon, {
              "aria-hidden": "true",
              className: "size-4"
            })
          }),
          /* @__PURE__ */ jsx("span", {
            className: "min-w-0 wrap-anywhere",
            children: query
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "text-muted-foreground text-sm",
        children: searching ? /* @__PURE__ */ jsx(ShimmerLabel2, {
          children: "Searching"
        }) : /* @__PURE__ */ jsxs("span", {
          className: "fade-in animate-in duration-300",
          children: [
            "Read ",
            results.length,
            " ",
            results.length === 1 ? "source" : "sources"
          ]
        })
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex min-h-[92px] flex-col",
        children: take(results, visibleResults).map((result) => /* @__PURE__ */ jsxs("div", {
          className: "fade-in slide-in-from-bottom-1 animate-in fill-mode-both hover:bg-foreground/[0.03] -mx-2.5 flex items-center gap-2.5 rounded-md px-2.5 py-1.5 transition-colors duration-300",
          children: [
            /* @__PURE__ */ jsx("span", {
              className: "bg-foreground/[0.06] text-muted-foreground flex size-4 shrink-0 items-center justify-center rounded-sm text-[9px] font-medium",
              children: result.domain.charAt(0).toUpperCase()
            }),
            /* @__PURE__ */ jsx("span", {
              className: "text-foreground min-w-0 flex-1 truncate text-base",
              children: result.title
            }),
            /* @__PURE__ */ jsx("span", {
              className: cn2(mono, "text-muted-foreground shrink-0"),
              children: result.domain
            })
          ]
        }, `${cycle}-${result.domain}`))
      })
    ]
  });
}

export { WebSearch2 };
