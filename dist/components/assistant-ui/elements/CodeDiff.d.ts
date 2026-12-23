import type { JSX } from "react";
import type { ComponentProps } from "react";
export type DiffKind = "context" | "added" | "removed";
export interface IDiffLine {
    kind: DiffKind;
    text: string;
}
export declare function CodeDiff({ filename, additions, deletions, lines, cycle, ...props }: ICodeDiffProps): JSX.Element;
interface ICodeDiffProps extends Omit<Omit<ComponentProps<"div">, "children" | "filename" | "additions" | "deletions" | "lines" | "cycle">, "className" | "style"> {
    filename: string;
    additions: number;
    deletions: number;
    lines: readonly IDiffLine[];
    cycle: number;
}
export {};
