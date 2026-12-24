export type DiffLineType = "add" | "del" | "normal" | "marker";
/** A run of one colour in a line of code. Every highlighter's token fits, so a plain text diff needs no highlighter. */
export interface IDiffToken {
    content: string;
    /** Where the run starts, unique within its line. */
    offset: number;
    color?: string | undefined;
}
/** Syntax colours of diff lines, keyed by the line itself. A line without an entry renders as plain text. */
export type DiffTokens = ReadonlyMap<IParsedDiffLine, readonly IDiffToken[]>;
export interface IDiffViewerInputFile {
    content: string;
    name?: string;
}
export interface IComputedDiff {
    lines: IParsedDiffLine[];
    hunks: IParsedDiffHunk[];
    additions: number;
    deletions: number;
}
export interface IParsedDiffLine {
    type: DiffLineType;
    content: string;
    oldLineNumber?: number | undefined;
    newLineNumber?: number | undefined;
}
export interface IParsedDiffHunk {
    header: string;
    lines: IParsedDiffLine[];
}
export interface IParsedDiffFile {
    oldName?: string | undefined;
    newName?: string | undefined;
    lines: IParsedDiffLine[];
    hunks: IParsedDiffHunk[];
    additions: number;
    deletions: number;
}
export interface ISplitDiffLinePair {
    left: IParsedDiffLine | null;
    right: IParsedDiffLine | null;
}
