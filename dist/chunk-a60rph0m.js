import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-9dt4nref.js";
import {
  paper,
  mono,
  codeScroll,
  codeSurface
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/ReviewableDiff.tsx
import { CheckIcon, XIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var GUTTER = { context: "", added: "+", removed: "−" };
function ReviewableDiff2({
  filename,
  hunks,
  onKeep,
  onDiscard,
  onApply,
  className,
  ...props
}) {
  const kept = hunks.filter((hunk) => hunk.decision === "kept").length;
  const pending = hunks.filter((hunk) => hunk.decision === "pending").length;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ReviewableDiff",
    "data-slot": "reviewable-diff",
    className: cn2(cn2(paper, "flex w-full max-w-md flex-col overflow-hidden rounded-md"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center justify-between px-4 pt-3 pb-2",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "font-mono text-sm",
            children: filename
          }),
          /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground tabular-nums"),
            children: [
              kept,
              " of ",
              hunks.length,
              " kept"
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex flex-col",
        children: hunks.map((hunk) => /* @__PURE__ */ jsxs("div", {
          className: cn2("border-foreground/[0.06] border-t transition-opacity duration-300", hunk.decision === "discarded" && "border-dashed"),
          children: [
            /* @__PURE__ */ jsxs("div", {
              className: "flex items-center gap-2 px-4 py-1.5",
              children: [
                /* @__PURE__ */ jsx("span", {
                  className: cn2(mono, "text-muted-foreground"),
                  children: hunk.range
                }),
                /* @__PURE__ */ jsx("span", {
                  className: "ms-auto flex items-center gap-2",
                  children: hunk.decision === "pending" && (onKeep || onDiscard) ? /* @__PURE__ */ jsxs(Fragment, {
                    children: [
                      onDiscard && /* @__PURE__ */ jsxs(Button2, {
                        type: "button",
                        "aria-label": `Discard hunk ${hunk.range}`,
                        onClick: () => onDiscard(hunk.id),
                        variant: "ghost",
                        children: [
                          /* @__PURE__ */ jsx(XIcon, {
                            "aria-hidden": "true",
                            "data-icon": "inline-start"
                          }),
                          "Discard"
                        ]
                      }),
                      onKeep && /* @__PURE__ */ jsxs(Button2, {
                        type: "button",
                        "aria-label": `Keep hunk ${hunk.range}`,
                        onClick: () => onKeep(hunk.id),
                        variant: "ghost",
                        children: [
                          /* @__PURE__ */ jsx(CheckIcon, {
                            "aria-hidden": "true",
                            "data-icon": "inline-start"
                          }),
                          "Keep"
                        ]
                      })
                    ]
                  }) : /* @__PURE__ */ jsx("span", {
                    className: cn2(mono, "fade-in animate-in duration-300", hunk.decision === "kept" ? "text-success" : "text-muted-foreground"),
                    children: hunk.decision
                  })
                })
              ]
            }),
            /* @__PURE__ */ jsx("div", {
              className: cn2(codeScroll, "pb-1.5 font-mono text-sm"),
              children: /* @__PURE__ */ jsx("div", {
                className: codeSurface,
                children: hunk.lines.map((line, i) => /* @__PURE__ */ jsxs("div", {
                  className: cn2("flex px-4 py-0.5 leading-relaxed whitespace-pre", line.kind === "context" && "text-muted-foreground", line.kind === "added" && "bg-success/10 text-foreground", line.kind === "removed" && "bg-destructive/10 text-foreground"),
                  children: [
                    /* @__PURE__ */ jsx("span", {
                      className: "w-4 shrink-0 select-none",
                      children: GUTTER[line.kind]
                    }),
                    /* @__PURE__ */ jsx("span", {
                      children: line.text
                    })
                  ]
                }, `${hunk.id}-${i}`))
              })
            })
          ]
        }, hunk.id))
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "border-foreground/[0.06] flex items-center justify-between border-t px-4 py-2.5",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground"),
            children: pending > 0 ? `${pending} left to review` : "All reviewed"
          }),
          onApply && /* @__PURE__ */ jsxs(Button2, {
            type: "button",
            disabled: pending > 0,
            onClick: onApply,
            variant: "default",
            children: [
              /* @__PURE__ */ jsx(CheckIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }),
              "Apply ",
              kept
            ]
          })
        ]
      })
    ]
  });
}

export { ReviewableDiff2 };
