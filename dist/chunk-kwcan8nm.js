import {
  cn2
} from "./chunk-sz57pn6b.js";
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
} from "./chunk-vbssvefh.js";
import {
  DiffViewerLine2
} from "./chunk-121hc3m8.js";
import {
  toParsedDiffLines
} from "./chunk-c05acmph.js";
import {
  paper
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/CodeDiff.tsx
import { useMemo } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
function CodeDiff2({ filename, additions, deletions, lines, cycle, ...props }) {
  const hunks = useMemo(() => [toParsedDiffLines(lines)], [lines]);
  const tokens = useDiffTokens(hunks, filename);
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "CodeDiff",
    "data-slot": "code-diff",
    className: cn2(diffViewerVariants2(), paper, "w-full max-w-md"),
    ...props,
    children: [
      /* @__PURE__ */ jsx(DiffViewerHeader2, {
        newName: filename,
        additions,
        deletions,
        copyable: false
      }),
      /* @__PURE__ */ jsx(DiffViewerContent2, {
        className: "py-2",
        children: hunks[0]?.map((line, index) => /* @__PURE__ */ jsx(DiffViewerLine2, {
          line,
          tokens,
          showLineNumbers: false,
          className: "fade-in animate-in fill-mode-both duration-300 motion-reduce:animate-none"
        }, `${cycle}-${index}-${line.content}`))
      })
    ]
  });
}

export { CodeDiff2 };
