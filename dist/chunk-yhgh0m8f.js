import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  IconText2
} from "./chunk-823emc7r.js";
import {
  Button2
} from "./chunk-n55bgxnb.js";
import {
  useDiffTokens
} from "./chunk-k6j3wn2e.js";
import {
  diffViewerVariants2
} from "./chunk-96hgs4zw.js";
import {
  DiffViewerContent2
} from "./chunk-wzarjett.js";
import {
  DiffViewerHeader2
} from "./chunk-nmg531d7.js";
import {
  DiffViewerLine2
} from "./chunk-0yj92tj1.js";
import {
  TaskStateIcon2
} from "./chunk-jtapdk6e.js";
import {
  toParsedDiffLines
} from "./chunk-c05acmph.js";
import {
  paper,
  cardBand,
  cardDivider,
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ReviewableDiff.tsx
import { useMemo } from "react";
import { CheckIcon, XIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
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
  const hunkLines = useMemo(() => hunks.map((hunk) => toParsedDiffLines(hunk.lines)), [hunks]);
  const changed = hunkLines.flat();
  const tokens = useDiffTokens(hunkLines, filename);
  const pending = hunks.filter((hunk) => hunk.decision === "pending").length;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ReviewableDiff",
    "data-slot": "reviewable-diff",
    className: cn2(diffViewerVariants2(), paper, "flex w-full max-w-md flex-col", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx(DiffViewerHeader2, {
        newName: filename,
        additions: changed.filter((line) => line.type === "add").length,
        deletions: changed.filter((line) => line.type === "del").length,
        copyable: false,
        children: /* @__PURE__ */ jsxs("span", {
          className: "shrink-0 font-sans text-sm font-normal text-muted-foreground tabular-nums",
          children: [
            kept,
            " of ",
            hunks.length,
            " kept"
          ]
        })
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex flex-col",
        children: hunks.map((hunk, hunkIndex) => /* @__PURE__ */ jsxs("div", {
          className: hunkIndex > 0 ? cardDivider : undefined,
          children: [
            /* @__PURE__ */ jsxs("div", {
              className: cn2(cardBand, "flex min-h-control-lg items-center gap-2 font-sans"),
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
                  }) : /* @__PURE__ */ jsx(IconText2, {
                    line: "text",
                    gap: "sm",
                    startEnhancer: hunk.decision !== "pending" && /* @__PURE__ */ jsx(TaskStateIcon2, {
                      state: hunk.decision === "kept" ? "done" : "cancelled"
                    }),
                    className: "fade-in animate-in text-sm text-muted-foreground duration-300",
                    children: hunk.decision
                  })
                })
              ]
            }),
            /* @__PURE__ */ jsx(DiffViewerContent2, {
              className: "pb-2",
              children: hunkLines[hunkIndex]?.map((line, index) => /* @__PURE__ */ jsx(DiffViewerLine2, {
                line,
                tokens,
                showLineNumbers: false
              }, `${hunk.id}-${index}`))
            })
          ]
        }, hunk.id))
      }),
      /* @__PURE__ */ jsxs("div", {
        className: cn2(cardDivider, "flex flex-wrap items-center justify-between gap-2 p-panel-sm font-sans"),
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-sm text-muted-foreground",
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
