import type { ComponentProps, JSX } from "react";
import type { DiffTokens, IParsedDiffLine } from "../utils/diffViewer/types.js";
export interface IDiffViewerTextProps extends Omit<ComponentProps<"code">, "children"> {
    line: IParsedDiffLine | null;
    /** Syntax colours of the file's lines. */
    tokens?: DiffTokens | undefined;
}
export declare function DiffViewerText({ line, tokens, className, ...props }: IDiffViewerTextProps): JSX.Element;
