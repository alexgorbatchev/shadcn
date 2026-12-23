import type { JSX } from "react";
import type { IParsedDiffFile, ISplitDiffLinePair } from "../utils/diffViewer/types.js";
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
export declare function DiffViewerFileContent({ file, splitLinePairs, viewMode, showLineNumbers, showIcon, showStats, copyable, maxCollapsedLines, }: IDiffViewerFileContentProps): JSX.Element;
export {};
