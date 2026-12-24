import type { JSX } from "react";
import type { ComponentProps } from "react";
import type { DiffTokens, IParsedDiffLine } from "../utils/diffViewer/types.js";
interface IDiffViewerLineProps extends ComponentProps<"div"> {
    line: IParsedDiffLine;
    showLineNumbers?: boolean | undefined;
    /** Syntax colours of the file's lines. */
    tokens?: DiffTokens | undefined;
}
export declare function DiffViewerLine({ line, showLineNumbers, tokens, className, ...props }: IDiffViewerLineProps): JSX.Element;
export {};
