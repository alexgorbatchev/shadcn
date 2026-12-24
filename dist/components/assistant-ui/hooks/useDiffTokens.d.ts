import type { DiffTokens, IParsedDiffLine } from "../utils/diffViewer/types.js";
/**
 * Syntax colours for the lines of one file's diff, keyed by line. Empty until the language has loaded, and for a file
 * whose language is unknown; the lines then render as plain text. Pass a stable `hunks` array.
 */
export declare function useDiffTokens(hunks: readonly (readonly IParsedDiffLine[])[], filename: string | undefined): DiffTokens;
