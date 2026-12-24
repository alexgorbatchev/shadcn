import { flattenEntries } from "./flattenEntries.js";
import { formatShortcut } from "./formatShortcut.js";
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

const RANKS = { shortcut: 0, start: 1, wordStarts: 2, label: 3, keywordStart: 4, keyword: 5, detail: 6 } as const;

/** Text without case or accents, so "resume" finds "Résumé". */
export function foldText(text: string): string {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function splitWords(text: string): readonly string[] {
  return text.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

/** A shortcut as typed or as shown, with each step's keys in one order, so "Cmd+Shift+Z" is also "Shift+Cmd+Z". */
function sortKeys(shortcut: string): string {
  return foldText(shortcut)
    .split(/\s+/)
    .map((step) =>
      step
        .split(/\+(?=.)/)
        .sort()
        .join("+"),
    )
    .join(" ");
}

/** Whether each word typed starts a word of its own, so "color co" means "Set color: Coral" and not any color. */
function startsWords(labelWords: readonly string[], words: readonly string[]): boolean {
  const unused = [...labelWords];
  return words.every((word) => {
    const index = unused.findIndex((candidate) => candidate.startsWith(word));
    if (index < 0) return false;
    unused.splice(index, 1);
    return true;
  });
}

function rankEntry(
  entry: ICommandEntry,
  query: string,
  platform: ShortcutPlatform,
  parentLabel?: string,
): IRankedEntry | undefined {
  const words = query.split(/\s+/);
  const label = foldText(parentLabel ? `${parentLabel} ${entry.label}` : entry.label);
  const match = (rank: number, matchedKeyword?: string): IRankedEntry => ({ entry, rank, parentLabel, matchedKeyword });
  const isShortcut = entry.activeShortcuts.some((shortcut) => {
    const { steps, text } = formatShortcut(shortcut, platform);
    return [text, steps.map((step) => step.join("+")).join(" ")].some((name) => sortKeys(name) === sortKeys(query));
  });
  if (isShortcut) return match(RANKS.shortcut);
  if (label.startsWith(query)) return match(RANKS.start);
  if (startsWords(splitWords(label), words)) return match(RANKS.wordStarts);
  if (words.every((word) => label.includes(word))) return match(RANKS.label);
  const keywords = entry.keywords.map((keyword) => ({ keyword, text: foldText(keyword) }));
  // Every word may match a different part, and the keyword people are told about is one the label does not show.
  const isKeywordMatch = words.every(
    (word) => label.includes(word) || keywords.some(({ text }) => text.includes(word)),
  );
  if (isKeywordMatch) {
    const unseen = words.filter((word) => !label.includes(word));
    const startsKeyword = (word: string) =>
      keywords.find(({ text }) => splitWords(text).some((part) => part.startsWith(word)));
    const [first = ""] = unseen;
    // "wall" is a better answer to "wal" than "drywall" is.
    if (unseen.every(startsKeyword)) return match(RANKS.keywordStart, startsKeyword(first)?.keyword);
    return match(RANKS.keyword, keywords.find(({ text }) => text.includes(first))?.keyword);
  }
  const detail = foldText(
    [label, ...entry.keywords, entry.description, entry.group].filter((part) => part !== undefined).join(" "),
  );
  return words.every((word) => detail.includes(word)) ? match(RANKS.detail) : undefined;
}

/**
 * The entries that match what was typed, best first: a shortcut in full, then the start of a label, the start of its
 * words, any part of it, and last keywords, descriptions and groups. Options are found together with their command's
 * label, such as "rating 5" for the fifth option of "Set rating".
 */
export function rankEntries(
  entries: readonly ICommandEntry[],
  query: string,
  platform: ShortcutPlatform,
): readonly IRankedEntry[] {
  const folded = foldText(query.trim());
  if (!folded) return entries.map((entry) => ({ entry, rank: 0 }));
  return flattenEntries(entries)
    .flatMap(({ entry, parent }) => {
      if (parent?.disabledReason) return [];
      const ranked = rankEntry(entry, folded, platform, parent?.label);
      return ranked ? [ranked] : [];
    })
    .sort((left, right) => left.rank - right.rank);
}
