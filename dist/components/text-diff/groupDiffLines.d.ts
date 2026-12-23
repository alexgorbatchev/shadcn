import type { IParsedDiffLine } from "../assistant-ui/utils/diffViewer/types.js";
import type { TextDiffSegment } from "./types.js";
/**
 * Splits diff lines into shown lines and runs of unchanged lines that fold away: an unchanged line stays shown when it
 * is within `contextLines` of a change, and a hidden run of one line stays shown because folding it saves nothing. With
 * no change at all, or with `contextLines` of `Infinity`, every line stays shown.
 */
export declare function groupDiffLines(lines: readonly IParsedDiffLine[], contextLines: number): TextDiffSegment[];
