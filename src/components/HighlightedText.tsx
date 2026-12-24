import type { ComponentProps, ReactElement } from "react";
import { cn } from "../utils/cn.js";

/** A term to mark: a string matches whole words, `{ text, prefix: true }` also matches words that start with it. */
type HighlightTerm = string | { text: string; prefix?: boolean };

type HighlightedTextProps = Omit<ComponentProps<"span">, "children"> & {
  /** The text to show. */
  text: string;
  /** The terms to mark, matched regardless of case at word boundaries. */
  terms: readonly HighlightTerm[];
};

/** A run of the text starting at `start`, marked when it matches a term. */
type HighlightRun = { text: string; start: number; isMatch: boolean };

const WORD_CHARACTER = String.raw`[\p{L}\p{N}\p{M}_]`;

function escapeRegExp(value: string): string {
  return value.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
}

/**
 * Splits `text` into runs, marking every case-insensitive whole-word match of a term, or every word that starts with a
 * prefix term. Where terms overlap, the longest one is marked.
 */
function highlightRunsOf(text: string, terms: readonly HighlightTerm[]): HighlightRun[] {
  const patterns = terms
    .map((term) =>
      typeof term === "string" ? { text: term.trim(), prefix: false } : { ...term, text: term.text.trim() },
    )
    .filter((term) => term.text !== "")
    .toSorted((left, right) => right.text.length - left.text.length)
    .map((term) => `${escapeRegExp(term.text)}${term.prefix === true ? `${WORD_CHARACTER}*` : ""}`);
  if (text === "") {
    return [];
  }
  if (patterns.length === 0) {
    return [{ text, start: 0, isMatch: false }];
  }
  const expression = new RegExp(`(?<!${WORD_CHARACTER})(?:${patterns.join("|")})(?!${WORD_CHARACTER})`, "giu");
  const runs: HighlightRun[] = [];
  let last = 0;
  for (const match of text.matchAll(expression)) {
    if (match.index > last) {
      runs.push({ text: text.slice(last, match.index), start: last, isMatch: false });
    }
    runs.push({ text: match[0], start: match.index, isMatch: true });
    last = match.index + match[0].length;
  }
  if (last < text.length) {
    runs.push({ text: text.slice(last), start: last, isMatch: false });
  }
  return runs;
}

/**
 * Text with the words a search matched marked, such as a search result's passage. Each match is a native `<mark>`, so
 * assistive technology and forced colours treat it as highlighted text; the rest of the text is left as it is.
 */
function HighlightedText({ text, terms, className, ...props }: HighlightedTextProps): ReactElement {
  return (
    <span data-slot="highlighted-text" className={cn("break-words", className)} {...props}>
      {highlightRunsOf(text, terms).map((run) =>
        run.isMatch ? (
          <mark
            key={run.start}
            data-slot="highlighted-text-match"
            className="rounded-xs box-decoration-clone bg-warning/35 px-0.5 text-foreground"
          >
            {run.text}
          </mark>
        ) : (
          <span key={run.start}>{run.text}</span>
        ),
      )}
    </span>
  );
}

export { HighlightedText };
export type { HighlightedTextProps, HighlightTerm };
