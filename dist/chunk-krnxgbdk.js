import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  diffViewerVariants2
} from "./chunk-96hgs4zw.js";
import {
  parsePatch2,
  computeDiff2,
  pairLinesForSplit
} from "./chunk-txwykmer.js";
import {
  ShowMoreButton
} from "./chunk-gnxqj13v.js";
import {
  useDiffTokens
} from "./chunk-k6j3wn2e.js";
import {
  DiffViewerFile2
} from "./chunk-xde8gbmd.js";
import {
  DiffViewerContent2
} from "./chunk-wzarjett.js";
import {
  DiffViewerHeader2
} from "./chunk-vbssvefh.js";
import {
  DiffViewerLine2
} from "./chunk-121hc3m8.js";
import {
  DiffViewerSplitLine2
} from "./chunk-5kb8yzhp.js";
import {
  Empty2,
  EmptyTitle2
} from "./chunk-1n9ja3gc.js";

// src/components/assistant-ui/elements/DiffViewer.tsx
import { useMemo as useMemo2 } from "react";

// src/components/assistant-ui/elements/DiffViewerFileContent.tsx
import { useId, useMemo, useState } from "react";

// src/components/assistant-ui/utils/diffViewer/formatUnifiedDiff.ts
function formatDiffLine(line) {
  if (line.type === "marker")
    return line.content;
  const indicator = line.type === "add" ? "+" : line.type === "del" ? "-" : " ";
  return `${indicator}${line.content}`;
}
function formatDiffFileName(name, prefix) {
  return name === "/dev/null" ? name : `${prefix}/${name ?? "file"}`;
}
function formatUnifiedDiff(file) {
  return [
    `--- ${formatDiffFileName(file.oldName, "a")}`,
    `+++ ${formatDiffFileName(file.newName, "b")}`,
    ...file.hunks.flatMap((hunk) => [hunk.header, ...hunk.lines.map(formatDiffLine)])
  ].join(`
`);
}

// src/components/assistant-ui/elements/DiffViewerFileContent.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function DiffViewerFileContent({
  file,
  splitLinePairs,
  viewMode,
  showLineNumbers,
  showIcon,
  showStats,
  copyable,
  maxCollapsedLines
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentId = useId();
  const hunkLines = useMemo(() => file.hunks.map((hunk) => hunk.lines), [file.hunks]);
  const tokens = useDiffTokens(hunkLines, file.newName === "/dev/null" ? file.oldName : file.newName ?? file.oldName);
  const renderedLineCount = viewMode === "split" ? splitLinePairs.length : file.lines.length;
  const isCollapsible = maxCollapsedLines !== undefined && maxCollapsedLines >= 0 && renderedLineCount > maxCollapsedLines;
  const isCollapsed = isCollapsible && !isExpanded;
  const visibleLineCount = isCollapsed ? maxCollapsedLines : renderedLineCount;
  return /* @__PURE__ */ jsxs(DiffViewerFile2, {
    className: "border-frame-edge [contain-intrinsic-size:auto_240px] [content-visibility:auto] not-first:border-t",
    children: [
      /* @__PURE__ */ jsx(DiffViewerHeader2, {
        oldName: file.oldName,
        newName: file.newName,
        additions: file.additions,
        deletions: file.deletions,
        showIcon,
        showStats,
        copyText: formatUnifiedDiff(file),
        copyable
      }),
      /* @__PURE__ */ jsx(DiffViewerContent2, {
        id: contentId,
        className: "py-2",
        children: viewMode === "split" ? splitLinePairs.slice(0, visibleLineCount).map((pair, pairIndex) => /* @__PURE__ */ jsx(DiffViewerSplitLine2, {
          pair,
          showLineNumbers,
          tokens
        }, pairIndex)) : file.lines.slice(0, visibleLineCount).map((line, lineIndex) => /* @__PURE__ */ jsx(DiffViewerLine2, {
          line,
          showLineNumbers,
          tokens
        }, lineIndex))
      }),
      isCollapsible && /* @__PURE__ */ jsx("div", {
        className: "border-frame-edge flex border-t px-panel-sm py-1.5",
        children: /* @__PURE__ */ jsx(ShowMoreButton, {
          isExpanded: !isCollapsed,
          onExpandedChange: setIsExpanded,
          controls: contentId,
          moreLabel: `Show all ${renderedLineCount} lines`,
          size: "sm"
        })
      })
    ]
  });
}

// src/components/assistant-ui/elements/DiffViewer.tsx
import { jsx as jsx2 } from "react/jsx-runtime";
function DiffViewer2({
  code,
  patch,
  oldFile,
  newFile,
  viewMode = "unified",
  showLineNumbers = true,
  showIcon = false,
  showStats = true,
  copyable = true,
  maxCollapsedLines,
  variant,
  size,
  className,
  components: _components,
  language: _language,
  node: _node,
  ...props
}) {
  const diffPatch = patch ?? code;
  const oldContent = oldFile?.content;
  const oldName = oldFile?.name;
  const newContent = newFile?.content;
  const newName = newFile?.name;
  const parsedFiles = useMemo2(() => {
    if (diffPatch) {
      return parsePatch2(diffPatch);
    }
    if (oldContent !== undefined && newContent !== undefined) {
      const { lines, hunks, additions, deletions } = computeDiff2(oldContent, newContent);
      return [
        {
          oldName,
          newName,
          lines,
          hunks,
          additions,
          deletions
        }
      ];
    }
    return [];
  }, [diffPatch, oldContent, oldName, newContent, newName]);
  const splitLinePairs = useMemo2(() => {
    if (viewMode !== "split")
      return [];
    return parsedFiles.map((file) => pairLinesForSplit(file.lines));
  }, [parsedFiles, viewMode]);
  if (parsedFiles.length === 0) {
    return /* @__PURE__ */ jsx2(Empty2, {
      "data-testid": "DiffViewer",
      ...props,
      className: cn2(diffViewerVariants2({ variant, size }), className),
      children: /* @__PURE__ */ jsx2(EmptyTitle2, {
        children: "No diff content provided"
      })
    });
  }
  return /* @__PURE__ */ jsx2("div", {
    "data-testid": "DiffViewer",
    ...props,
    "data-slot": "diff-viewer",
    "data-view-mode": viewMode,
    "data-variant": variant ?? "default",
    "data-size": size ?? "default",
    className: cn2(diffViewerVariants2({ variant, size }), className),
    children: parsedFiles.map((file, fileIndex) => /* @__PURE__ */ jsx2(DiffViewerFileContent, {
      file,
      splitLinePairs: splitLinePairs[fileIndex] ?? [],
      viewMode,
      showLineNumbers,
      showIcon,
      showStats,
      copyable,
      maxCollapsedLines
    }, fileIndex))
  });
}

export { DiffViewer2 };
