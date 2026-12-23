import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  paper,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/ResearchReport.tsx
import { CheckIcon, Loader2Icon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ResearchReport2({
  title,
  sections,
  sourcesRead,
  className,
  ...props
}) {
  const done = sections.filter((section) => section.state === "done").length;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ResearchReport",
    "data-slot": "research-report",
    className: cn2(cn2(paper, "flex w-full max-w-sm flex-col gap-3 rounded-md p-4"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-1",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-base font-medium",
            children: title
          }),
          /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground tabular-nums"),
            children: [
              done,
              "/",
              sections.length,
              " sections · ",
              sourcesRead,
              " sources read"
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex flex-col",
        children: sections.map((section) => /* @__PURE__ */ jsxs("div", {
          className: "border-foreground/[0.06] flex flex-col gap-1 border-t py-2 first:border-t-0 first:pt-0",
          children: [
            /* @__PURE__ */ jsxs("div", {
              className: "flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsx("span", {
                  className: "flex size-4 shrink-0 items-center justify-center",
                  children: section.state === "done" ? /* @__PURE__ */ jsx(CheckIcon, {
                    "aria-hidden": "true",
                    className: cn2("size-4")
                  }) : section.state === "writing" ? /* @__PURE__ */ jsx(Loader2Icon, {
                    "aria-hidden": "true",
                    className: cn2("size-4", "animate-spin motion-reduce:animate-none")
                  }) : /* @__PURE__ */ jsx("span", {
                    "aria-hidden": true,
                    className: "size-2 rounded-full border border-muted-foreground"
                  })
                }),
                /* @__PURE__ */ jsx("span", {
                  className: cn2("min-w-0 flex-1 truncate text-base", section.state === "pending" ? "text-foreground/85" : "text-foreground"),
                  children: section.heading
                }),
                section.sources > 0 && /* @__PURE__ */ jsxs("span", {
                  className: cn2(mono, "text-muted-foreground shrink-0"),
                  children: [
                    section.sources,
                    " src"
                  ]
                })
              ]
            }),
            section.preview && /* @__PURE__ */ jsx("p", {
              className: "text-muted-foreground fade-in animate-in ps-6 text-sm leading-relaxed duration-300",
              children: section.preview
            })
          ]
        }, section.id))
      })
    ]
  });
}

export { ResearchReport2 };
