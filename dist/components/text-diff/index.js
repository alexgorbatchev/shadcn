import {
  cn2
} from "../../chunk-sz57pn6b.js";
import"../../chunk-r4m2rwnx.js";
import"../../chunk-sngtcwn2.js";
import"../../chunk-311evavt.js";
import"../../chunk-rjjwytbx.js";
import"../../chunk-y27kesza.js";
import"../../chunk-jpvw9xqy.js";
import {
  Button2
} from "../../chunk-n55bgxnb.js";
import {
  computeDiff2,
  pairLinesForSplit
} from "../../chunk-8dst8ang.js";
import {
  diffViewerVariants2
} from "../../chunk-96hgs4zw.js";
import {
  DiffViewerLine2
} from "../../chunk-0yj92tj1.js";
import {
  DiffViewerSplitLine2
} from "../../chunk-m4f6nvt0.js";
import {
  useElementSize
} from "../../chunk-fecmzpgx.js";
import"../../chunk-7rgee5rs.js";

// src/components/text-diff/TextDiff.tsx
import { FoldVerticalIcon, UnfoldVerticalIcon } from "lucide-react";
import { Fragment, useId, useMemo, useRef, useState } from "react";

// src/components/text-diff/groupDiffLines.ts
function groupDiffLines(lines, contextLines) {
  const changed = lines.flatMap((line, index) => line.type === "add" || line.type === "del" ? [index] : []);
  if (changed.length === 0)
    return lines.length ? [{ kind: "lines", lines: [...lines] }] : [];
  const isNearChange = (index) => changed.some((changedIndex) => Math.abs(changedIndex - index) <= contextLines);
  const segments = [];
  let index = 0;
  while (index < lines.length) {
    const start = index;
    const isShown = isNearChange(index);
    while (index < lines.length && isNearChange(index) === isShown)
      index += 1;
    const run = lines.slice(start, index);
    const previous = segments.at(-1);
    if (isShown || run.length < 2) {
      if (previous?.kind === "lines")
        previous.lines.push(...run);
      else
        segments.push({ kind: "lines", lines: run });
    } else
      segments.push({ kind: "unchanged", start, lines: run });
  }
  return segments;
}

// src/components/text-diff/TextDiff.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var SPLIT_MIN_WIDTH = 560;
var CONTEXT_LINES = 3;
function withFinalNewline(text) {
  return text === "" || text.endsWith(`
`) ? text : `${text}
`;
}
function formatUnchanged(count) {
  return `${count} unchanged ${count === 1 ? "line" : "lines"}`;
}
function SignLabel({ sign, label }) {
  return /* @__PURE__ */ jsxs("span", {
    className: "flex min-w-0 items-center gap-1",
    children: [
      /* @__PURE__ */ jsx("span", {
        "aria-hidden": "true",
        className: sign === "-" ? "text-destructive" : "text-success",
        children: sign
      }),
      /* @__PURE__ */ jsx("span", {
        className: "truncate",
        children: label
      })
    ]
  });
}
function TextDiff({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  viewMode = "auto",
  splitMinWidth = SPLIT_MIN_WIDTH,
  contextLines = CONTEXT_LINES,
  showLineNumbers = true,
  variant = "default",
  showLegend = true,
  className,
  ...props
}) {
  const container = useRef(null);
  const size = useElementSize(container);
  const [expanded, setExpanded] = useState(() => new Set);
  const idPrefix = useId();
  const segments = useMemo(() => groupDiffLines(computeDiff2(withFinalNewline(before), withFinalNewline(after)).lines, contextLines), [before, after, contextLines]);
  const isSplit = viewMode === "split" || viewMode === "auto" && size !== undefined && size.width >= splitMinWidth;
  const renderLines = (lines) => isSplit ? pairLinesForSplit(lines).map((pair, index) => /* @__PURE__ */ jsx(DiffViewerSplitLine2, {
    pair,
    showLineNumbers
  }, index)) : lines.map((line, index) => /* @__PURE__ */ jsx(DiffViewerLine2, {
    line,
    showLineNumbers
  }, index));
  const toggle = (start) => setExpanded((current) => {
    const next = new Set(current);
    if (!next.delete(start))
      next.add(start);
    return next;
  });
  return /* @__PURE__ */ jsxs("div", {
    ref: container,
    "data-testid": "TextDiff",
    "data-slot": "text-diff",
    "data-view-mode": isSplit ? "split" : "unified",
    "data-scroll": "none",
    ...props,
    className: cn2(diffViewerVariants2({ variant, size: "sm" }), className),
    children: [
      showLegend && /* @__PURE__ */ jsxs("div", {
        "data-testid": "TextDiff--legend",
        className: cn2("flex min-h-control-lg items-center border-b border-frame-edge font-sans text-xs font-medium tracking-wide text-muted-foreground", isSplit ? "[&>*]:w-1/2 [&>*:first-child]:border-e [&>*:first-child]:border-frame-edge [&>*:first-child]:ps-control-x [&>*:first-child]:pe-control-x [&>*:last-child]:px-control-x" : "gap-4 px-control-x"),
        children: [
          /* @__PURE__ */ jsx(SignLabel, {
            sign: "-",
            label: beforeLabel
          }),
          /* @__PURE__ */ jsx(SignLabel, {
            sign: "+",
            label: afterLabel
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: cn2((variant !== "ghost" || showLegend) && "py-2"),
        children: segments.map((segment, segmentIndex) => {
          if (segment.kind === "lines")
            return /* @__PURE__ */ jsx(Fragment, {
              children: renderLines(segment.lines)
            }, segmentIndex);
          const isExpanded = expanded.has(segment.start);
          const regionId = `${idPrefix}-${segment.start}`;
          return /* @__PURE__ */ jsxs(Fragment, {
            children: [
              /* @__PURE__ */ jsx("div", {
                "data-slot": "text-diff-fold",
                className: "my-1 flex items-center border-y border-frame-edge bg-muted/40 px-control-x py-1 font-sans",
                children: /* @__PURE__ */ jsxs(Button2, {
                  type: "button",
                  variant: "outline",
                  size: "xs",
                  "aria-expanded": isExpanded,
                  "aria-controls": regionId,
                  onClick: () => toggle(segment.start),
                  children: [
                    isExpanded ? /* @__PURE__ */ jsx(FoldVerticalIcon, {
                      "aria-hidden": "true",
                      "data-icon": "inline-start"
                    }) : /* @__PURE__ */ jsx(UnfoldVerticalIcon, {
                      "aria-hidden": "true",
                      "data-icon": "inline-start"
                    }),
                    isExpanded ? `Hide ${formatUnchanged(segment.lines.length)}` : `Show ${formatUnchanged(segment.lines.length)}`
                  ]
                })
              }),
              /* @__PURE__ */ jsx("div", {
                id: regionId,
                hidden: !isExpanded,
                children: isExpanded && renderLines(segment.lines)
              })
            ]
          }, segmentIndex);
        })
      })
    ]
  });
}
export {
  TextDiff
};
