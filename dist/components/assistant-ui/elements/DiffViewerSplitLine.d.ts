import type { JSX } from "react";
import type { ComponentProps } from "react";
import type { DiffTokens, ISplitDiffLinePair } from "../utils/diffViewer/types.js";
interface IDiffViewerSplitLineProps extends ComponentProps<"div"> {
    pair: ISplitDiffLinePair;
    showLineNumbers?: boolean | undefined;
    /** Syntax colours of the file's lines. */
    tokens?: DiffTokens | undefined;
}
export declare function DiffViewerSplitLine({ pair, showLineNumbers, tokens, className, ...props }: IDiffViewerSplitLineProps): JSX.Element;
export {};
