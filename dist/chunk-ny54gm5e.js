import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  ShimmerLabel2
} from "./chunk-228jkv3n.js";
import {
  take
} from "./chunk-v8ks0cfq.js";
import {
  field,
  mono
} from "./chunk-fgmcbtyt.js";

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
        className: cn2(field, "text-muted-foreground inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-2 text-sm"),
        children: [
          /* @__PURE__ */ jsx(SearchIcon, {
            "aria-hidden": "true",
            className: cn2("size-4")
          }),
          query
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "text-muted-foreground text-sm",
        children: searching ? /* @__PURE__ */ jsx(ShimmerLabel2, {
          children: "Searching"
        }) : /* @__PURE__ */ jsx("span", {
          className: "fade-in animate-in duration-300",
          children: "Read 3 sources"
        })
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex min-h-[92px] flex-col",
        children: take(results, visibleResults).map((result) => /* @__PURE__ */ jsxs("div", {
          className: "fade-in slide-in-from-bottom-1 animate-in fill-mode-both hover:bg-foreground/[0.03] -mx-2.5 flex items-center gap-2.5 rounded-md px-2.5 py-1.5 transition-colors duration-300",
          children: [
            /* @__PURE__ */ jsx("span", {
              className: "bg-foreground/[0.06] text-muted-foreground flex size-4 shrink-0 items-center justify-center rounded text-[9px] font-medium",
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
