import type { JSX } from "react";
import type { ComponentProps } from "react";
import type { IParsedDiffLine } from "../utils/diffViewer/types.js";
interface IDiffViewerLineProps extends ComponentProps<"div"> {
    line: IParsedDiffLine;
    showLineNumbers?: boolean | undefined;
}
export declare function DiffViewerLine({ line, showLineNumbers, className, ...props }: IDiffViewerLineProps): JSX.Element;
export {};
