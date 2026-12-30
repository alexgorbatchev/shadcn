import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  IconSlot2
} from "./chunk-hf8tp1xr.js";
import {
  TaskStateIcon2
} from "./chunk-k1dgxhqh.js";
import {
  card
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ResearchReport.tsx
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
    className: cn2(card, "max-w-sm gap-3", className),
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
            className: "text-sm text-muted-foreground tabular-nums",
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
              className: "flex items-baseline gap-2",
              children: [
                /* @__PURE__ */ jsx(IconSlot2, {
                  text: "base",
                  children: /* @__PURE__ */ jsx(TaskStateIcon2, {
                    state: section.state === "done" ? "done" : section.state === "writing" ? "working" : "waiting"
                  })
                }),
                /* @__PURE__ */ jsx("span", {
                  className: cn2("min-w-0 flex-1 truncate text-base", section.state === "pending" ? "text-foreground/85" : "text-foreground"),
                  children: section.heading
                }),
                section.sources > 0 && /* @__PURE__ */ jsxs("span", {
                  className: "shrink-0 text-sm text-muted-foreground tabular-nums",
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
