import type { JSX } from "react";
type ReviewableDiffProps = Omit<ComponentProps<"div">, "children" | "filename" | "hunks" | "onKeep" | "onDiscard" | "onApply"> & {
    filename: string;
    hunks: readonly IDiffHunk[];
    onKeep?: (id: string) => void;
    onDiscard?: (id: string) => void;
    onApply?: () => void;
};
import { type ComponentProps } from "react";
import type { IDiffLine } from "./CodeDiff.js";
export type HunkDecision = "pending" | "kept" | "discarded";
export interface IDiffHunk {
    id: string;
    range: string;
    decision: HunkDecision;
    lines: readonly IDiffLine[];
}
export declare function ReviewableDiff({ filename, hunks, onKeep, onDiscard, onApply, className, ...props }: ReviewableDiffProps): JSX.Element;
export {};
