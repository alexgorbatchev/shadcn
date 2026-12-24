import { ShowMoreButton } from "./ShowMoreButton.js";
import type { JSX } from "react";
import { useId, useMemo, useState } from "react";
import { useDiffTokens } from "../hooks/useDiffTokens.js";
import type { IParsedDiffFile, ISplitDiffLinePair } from "../utils/diffViewer/types.js";
import { formatUnifiedDiff } from "../utils/diffViewer/formatUnifiedDiff.js";
import { DiffViewerFile } from "./DiffViewerFile.js";
import { DiffViewerContent } from "./DiffViewerContent.js";
import { DiffViewerHeader } from "./DiffViewerHeader.js";
import { DiffViewerLine } from "./DiffViewerLine.js";
import { DiffViewerSplitLine } from "./DiffViewerSplitLine.js";
interface IDiffViewerFileContentProps {
  file: IParsedDiffFile;
  splitLinePairs: ISplitDiffLinePair[];
  viewMode: "split" | "unified";
  showLineNumbers: boolean;
  showIcon: boolean;
  showStats: boolean;
  copyable: boolean;
  maxCollapsedLines: number | undefined;
}
export function DiffViewerFileContent({
  file,
  splitLinePairs,
  viewMode,
  showLineNumbers,
  showIcon,
  showStats,
  copyable,
  maxCollapsedLines,
}: IDiffViewerFileContentProps): JSX.Element {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentId = useId();
  const hunkLines = useMemo(() => file.hunks.map((hunk) => hunk.lines), [file.hunks]);
  const tokens = useDiffTokens(hunkLines, file.newName === "/dev/null" ? file.oldName : (file.newName ?? file.oldName));
  const renderedLineCount = viewMode === "split" ? splitLinePairs.length : file.lines.length;
  const isCollapsible =
    maxCollapsedLines !== undefined && maxCollapsedLines >= 0 && renderedLineCount > maxCollapsedLines;
  const isCollapsed = isCollapsible && !isExpanded;
  const visibleLineCount = isCollapsed ? maxCollapsedLines : renderedLineCount;
  return (
    <DiffViewerFile className="border-frame-edge [contain-intrinsic-size:auto_240px] [content-visibility:auto] not-first:border-t">
      <DiffViewerHeader
        oldName={file.oldName}
        newName={file.newName}
        additions={file.additions}
        deletions={file.deletions}
        showIcon={showIcon}
        showStats={showStats}
        copyText={formatUnifiedDiff(file)}
        copyable={copyable}
      />
      <DiffViewerContent id={contentId} className="py-2">
        {viewMode === "split"
          ? splitLinePairs
              .slice(0, visibleLineCount)
              .map((pair, pairIndex) => (
                <DiffViewerSplitLine key={pairIndex} pair={pair} showLineNumbers={showLineNumbers} tokens={tokens} />
              ))
          : file.lines
              .slice(0, visibleLineCount)
              .map((line, lineIndex) => (
                <DiffViewerLine key={lineIndex} line={line} showLineNumbers={showLineNumbers} tokens={tokens} />
              ))}
      </DiffViewerContent>
      {isCollapsible && (
        <div className="border-frame-edge flex border-t px-panel-sm py-1.5">
          <ShowMoreButton
            isExpanded={!isCollapsed}
            onExpandedChange={setIsExpanded}
            controls={contentId}
            moreLabel={`Show all ${renderedLineCount} lines`}
            size="sm"
          />
        </div>
      )}
    </DiffViewerFile>
  );
}
