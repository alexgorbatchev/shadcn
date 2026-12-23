import type { JSX } from "react";
import type { ComponentProps } from "react";
import type { ISplitDiffLinePair } from "../utils/diffViewer/types.js";
interface IDiffViewerSplitLineProps extends ComponentProps<"div"> {
    pair: ISplitDiffLinePair;
    showLineNumbers?: boolean | undefined;
}
export declare function DiffViewerSplitLine({ pair, showLineNumbers, className, ...props }: IDiffViewerSplitLineProps): JSX.Element;
export {};
