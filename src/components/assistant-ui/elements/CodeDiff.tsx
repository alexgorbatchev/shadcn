import { useMemo, type ComponentProps, type JSX } from "react";
import { cn } from "../../../utils/cn.js";
import { useDiffTokens } from "../hooks/useDiffTokens.js";
import { diffViewerVariants } from "../utils/diffViewer/constants.js";
import { toParsedDiffLines } from "../utils/diffViewer/toParsedDiffLines.js";
import { paper } from "./constants.js";
import { DiffViewerContent } from "./DiffViewerContent.js";
import { DiffViewerHeader } from "./DiffViewerHeader.js";
import { DiffViewerLine } from "./DiffViewerLine.js";

export type DiffKind = "context" | "added" | "removed";
export interface IDiffLine {
  kind: DiffKind;
  text: string;
}
export function CodeDiff({ filename, additions, deletions, lines, cycle, ...props }: ICodeDiffProps): JSX.Element {
  const hunks = useMemo(() => [toParsedDiffLines(lines)], [lines]);
  const tokens = useDiffTokens(hunks, filename);
  return (
    <div
      data-testid="CodeDiff"
      data-slot="code-diff"
      className={cn(diffViewerVariants(), paper, "w-full max-w-md")}
      {...props}
    >
      <DiffViewerHeader newName={filename} additions={additions} deletions={deletions} copyable={false} />
      <DiffViewerContent className="py-2">
        {hunks[0]?.map((line, index) => (
          <DiffViewerLine
            key={`${cycle}-${index}-${line.content}`}
            line={line}
            tokens={tokens}
            showLineNumbers={false}
            className="fade-in animate-in fill-mode-both duration-300 motion-reduce:animate-none"
          />
        ))}
      </DiffViewerContent>
    </div>
  );
}
interface ICodeDiffProps extends Omit<
  Omit<ComponentProps<"div">, "children" | "filename" | "additions" | "deletions" | "lines" | "cycle">,
  "className" | "style"
> {
  filename: string;
  additions: number;
  deletions: number;
  lines: readonly IDiffLine[];
  cycle: number;
}
