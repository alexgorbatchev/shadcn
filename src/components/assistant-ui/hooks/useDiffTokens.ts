import { useEffect, useState } from "react";
import type { ThemedToken } from "shiki/core";
import { bundledLanguages } from "shiki/langs";
import { findBundled, getHighlighter, semanticCodeTheme } from "../utils/codeHighlighter.js";
import type { DiffTokens, IParsedDiffLine } from "../utils/diffViewer/types.js";

const NO_TOKENS: DiffTokens = new Map();
/** Tokenizing runs on the main thread, so a longer diff stays plain. */
const MAX_LINES = 2000;

/** The Shiki language of a file name, from its extension or, as for `Dockerfile`, its whole name. */
function languageOf(filename: string | undefined): string | undefined {
  const id = filename?.split("/").at(-1)?.split(".").at(-1)?.toLowerCase();
  return id && findBundled(bundledLanguages, id) ? id : undefined;
}

/** Highlights each side of a diff as one text, so a string or comment over several lines keeps its colour. */
async function tokenizeDiff(hunks: readonly (readonly IParsedDiffLine[])[], language: string): Promise<DiffTokens> {
  const input = findBundled(bundledLanguages, language);
  if (!input) return NO_TOKENS;
  const highlighter = await getHighlighter("javascript");
  await highlighter.loadLanguage(input);
  const tokens = new Map<IParsedDiffLine, readonly ThemedToken[]>();
  for (const hunk of hunks) {
    for (const changed of ["del", "add"] as const) {
      const side = hunk.filter((line) => line.type === "normal" || line.type === changed);
      const code = side.map((line) => line.content).join("\n");
      const rows = highlighter.codeToTokensBase(code, { lang: language, theme: semanticCodeTheme });
      side.forEach((line, index) => {
        const row = rows[index];
        if (row) tokens.set(line, row);
      });
    }
  }
  return tokens;
}

/**
 * Syntax colours for the lines of one file's diff, keyed by line. Empty until the language has loaded, and for a file
 * whose language is unknown; the lines then render as plain text. Pass a stable `hunks` array.
 */
export function useDiffTokens(
  hunks: readonly (readonly IParsedDiffLine[])[],
  filename: string | undefined,
): DiffTokens {
  const [tokens, setTokens] = useState<DiffTokens>(NO_TOKENS);
  const language = languageOf(filename);
  useEffect(() => {
    if (!language || hunks.reduce((sum, hunk) => sum + hunk.length, 0) > MAX_LINES) return undefined;
    let active = true;
    tokenizeDiff(hunks, language).then(
      (next) => {
        if (active) setTokens(next);
      },
      (error: unknown) => {
        console.error("[diff] highlighting failed", error);
      },
    );
    return () => {
      active = false;
    };
  }, [hunks, language]);
  return tokens;
}
