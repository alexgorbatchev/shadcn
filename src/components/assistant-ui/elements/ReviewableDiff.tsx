import { IconText } from "../../IconText.js";
import { Button } from "../../Button.js";
import type { JSX } from "react";
type ReviewableDiffProps = Omit<
  ComponentProps<"div">,
  "children" | "filename" | "hunks" | "onKeep" | "onDiscard" | "onApply"
> & {
  filename: string;
  hunks: readonly IDiffHunk[];
  onKeep?: (id: string) => void;
  onDiscard?: (id: string) => void;
  onApply?: () => void;
};
import { useMemo, type ComponentProps } from "react";
import { CheckIcon, XIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { useDiffTokens } from "../hooks/useDiffTokens.js";
import { diffViewerVariants } from "../utils/diffViewer/constants.js";
import { toParsedDiffLines } from "../utils/diffViewer/toParsedDiffLines.js";
import { cardBand, cardDivider, mono, paper } from "./constants.js";
import { DiffViewerContent } from "./DiffViewerContent.js";
import { DiffViewerHeader } from "./DiffViewerHeader.js";
import { DiffViewerLine } from "./DiffViewerLine.js";
import { TaskStateIcon } from "./TaskStateIcon.js";
import type { IDiffLine } from "./CodeDiff.js";
export type HunkDecision = "pending" | "kept" | "discarded";
export interface IDiffHunk {
  id: string;
  range: string;
  decision: HunkDecision;
  lines: readonly IDiffLine[];
}
export function ReviewableDiff({
  filename,
  hunks,
  onKeep,
  onDiscard,
  onApply,
  className,
  ...props
}: ReviewableDiffProps): JSX.Element {
  const kept = hunks.filter((hunk) => hunk.decision === "kept").length;
  const hunkLines = useMemo(() => hunks.map((hunk) => toParsedDiffLines(hunk.lines)), [hunks]);
  const changed = hunkLines.flat();
  const tokens = useDiffTokens(hunkLines, filename);
  const pending = hunks.filter((hunk) => hunk.decision === "pending").length;
  return (
    <div
      data-testid="ReviewableDiff"
      data-slot="reviewable-diff"
      className={cn(diffViewerVariants(), paper, "flex w-full max-w-md flex-col", className)}
      {...props}
    >
      <DiffViewerHeader
        newName={filename}
        additions={changed.filter((line) => line.type === "add").length}
        deletions={changed.filter((line) => line.type === "del").length}
        copyable={false}
      >
        <span className="shrink-0 font-sans text-sm font-normal text-muted-foreground tabular-nums">
          {kept} of {hunks.length} kept
        </span>
      </DiffViewerHeader>

      <div className="flex flex-col">
        {hunks.map((hunk, hunkIndex) => (
          <div key={hunk.id} className={hunkIndex > 0 ? cardDivider : undefined}>
            <div className={cn(cardBand, "flex min-h-control-lg items-center gap-2 font-sans")}>
              <span className={cn(mono, "text-muted-foreground")}>{hunk.range}</span>
              <span className="ms-auto flex items-center gap-2">
                {hunk.decision === "pending" && (onKeep || onDiscard) ? (
                  <>
                    {onDiscard && (
                      <Button
                        type="button"
                        aria-label={`Discard hunk ${hunk.range}`}
                        onClick={() => onDiscard(hunk.id)}
                        variant="ghost"
                      >
                        <XIcon aria-hidden="true" data-icon="inline-start" />
                        Discard
                      </Button>
                    )}
                    {onKeep && (
                      <Button
                        type="button"
                        aria-label={`Keep hunk ${hunk.range}`}
                        onClick={() => onKeep(hunk.id)}
                        variant="ghost"
                      >
                        <CheckIcon aria-hidden="true" data-icon="inline-start" />
                        Keep
                      </Button>
                    )}
                  </>
                ) : (
                  <IconText
                    line="text"
                    gap="sm"
                    startEnhancer={
                      hunk.decision !== "pending" && (
                        <TaskStateIcon state={hunk.decision === "kept" ? "done" : "cancelled"} />
                      )
                    }
                    className="fade-in animate-in text-sm text-muted-foreground duration-300"
                  >
                    {hunk.decision}
                  </IconText>
                )}
              </span>
            </div>
            <DiffViewerContent className="pb-2">
              {hunkLines[hunkIndex]?.map((line, index) => (
                <DiffViewerLine key={`${hunk.id}-${index}`} line={line} tokens={tokens} showLineNumbers={false} />
              ))}
            </DiffViewerContent>
          </div>
        ))}
      </div>

      <div className={cn(cardDivider, "flex flex-wrap items-center justify-between gap-2 p-panel-sm font-sans")}>
        <span className="text-sm text-muted-foreground">
          {pending > 0 ? `${pending} left to review` : "All reviewed"}
        </span>
        {onApply && (
          <Button type="button" disabled={pending > 0} onClick={onApply} variant="default">
            <CheckIcon aria-hidden="true" data-icon="inline-start" />
            Apply {kept}
          </Button>
        )}
      </div>
    </div>
  );
}
