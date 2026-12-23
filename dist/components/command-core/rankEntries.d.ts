import type { ICommandEntry, ShortcutPlatform } from "./types.js";
export interface IRankedEntry {
    entry: ICommandEntry;
    /** Lower is better. */
    rank: number;
    /** The command whose option this is. */
    parentLabel?: string;
    /** The keyword that matched when nothing people can see did. */
    matchedKeyword?: string;
}
/** Text without case or accents, so "resume" finds "Résumé". */
export declare function foldText(text: string): string;
/**
 * The entries that match what was typed, best first: a shortcut in full, then the start of a label, the start of its
 * words, any part of it, and last keywords, descriptions and groups. Options are found together with their command's
 * label, such as "rating 5" for the fifth option of "Set rating".
 */
export declare function rankEntries(entries: readonly ICommandEntry[], query: string, platform: ShortcutPlatform): readonly IRankedEntry[];
