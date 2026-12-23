import type { ComponentProps, JSX } from "react";
import type { IParsedDiffLine } from "../utils/diffViewer/types.js";
export interface IDiffViewerTextProps extends Omit<ComponentProps<"code">, "children"> {
    line: IParsedDiffLine | null;
}
export declare function DiffViewerText({ line, className, ...props }: IDiffViewerTextProps): JSX.Element;
