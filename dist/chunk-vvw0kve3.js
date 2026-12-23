import {
  ShareMeter2
} from "./chunk-mammcx1w.js";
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
  take,
  pct,
  announced
} from "./chunk-v8ks0cfq.js";
import {
  paper,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/RetrievalChunks.tsx
import { DatabaseIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function RetrievalChunks2({
  query,
  chunks,
  visibleCount,
  searching,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "RetrievalChunks",
    "data-slot": "retrieval-chunks",
    className: cn2(cn2("flex w-full max-w-sm flex-col gap-2.5"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("span", {
        className: cn2("bg-secondary", "text-muted-foreground inline-flex w-fit max-w-full items-start gap-1.5 rounded-sm px-3 py-1.5 text-sm"),
        children: [
          /* @__PURE__ */ jsx(RowIcon, {
            children: /* @__PURE__ */ jsx(DatabaseIcon, {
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
          children: "Retrieving"
        }) : /* @__PURE__ */ jsxs("span", {
          className: "fade-in animate-in duration-300",
          children: [
            chunks.length,
            " ",
            chunks.length === 1 ? "passage" : "passages",
            " above threshold"
          ]
        })
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex min-h-[112px] flex-col gap-1.5",
        children: take(chunks, visibleCount).map((chunk) => /* @__PURE__ */ jsxs("div", {
          className: cn2(paper, "fade-in slide-in-from-bottom-1 animate-in fill-mode-both flex flex-col gap-1.5 rounded-md px-3.5 py-2.5 duration-300"),
          children: [
            /* @__PURE__ */ jsxs("div", {
              className: "flex items-baseline gap-2",
              children: [
                /* @__PURE__ */ jsx("span", {
                  className: "text-foreground min-w-0 flex-1 truncate text-base font-medium",
                  children: chunk.source
                }),
                /* @__PURE__ */ jsx("span", {
                  className: cn2(mono, "text-muted-foreground shrink-0"),
                  children: chunk.locator
                }),
                /* @__PURE__ */ jsx("span", {
                  className: cn2(mono, "shrink-0 tabular-nums", chunk.score >= 0.8 ? "text-success" : "text-muted-foreground"),
                  children: chunk.score.toFixed(2)
                })
              ]
            }),
            /* @__PURE__ */ jsx("p", {
              className: "text-muted-foreground line-clamp-2 text-sm leading-relaxed",
              children: chunk.text
            }),
            /* @__PURE__ */ jsx(ShareMeter2, {
              label: `${chunk.source} relevance score`,
              percentage: announced(pct(chunk.score, 1)),
              valueText: `${chunk.score.toFixed(2)} of 1.00`
            })
          ]
        }, chunk.id))
      })
    ]
  });
}

export { RetrievalChunks2 };
