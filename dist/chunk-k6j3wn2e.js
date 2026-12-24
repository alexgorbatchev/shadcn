import {
  semanticCodeTheme,
  getHighlighter,
  findBundled
} from "./chunk-yxfmbjk1.js";

// src/components/assistant-ui/hooks/useDiffTokens.ts
import { useEffect, useState } from "react";
import { bundledLanguages } from "shiki/langs";
var NO_TOKENS = new Map;
var MAX_LINES = 2000;
function languageOf(filename) {
  const id = filename?.split("/").at(-1)?.split(".").at(-1)?.toLowerCase();
  return id && findBundled(bundledLanguages, id) ? id : undefined;
}
async function tokenizeDiff(hunks, language) {
  const input = findBundled(bundledLanguages, language);
  if (!input)
    return NO_TOKENS;
  const highlighter = await getHighlighter("javascript");
  await highlighter.loadLanguage(input);
  const tokens = new Map;
  for (const hunk of hunks) {
    for (const changed of ["del", "add"]) {
      const side = hunk.filter((line) => line.type === "normal" || line.type === changed);
      const code = side.map((line) => line.content).join(`
`);
      const rows = highlighter.codeToTokensBase(code, { lang: language, theme: semanticCodeTheme });
      side.forEach((line, index) => {
        const row = rows[index];
        if (row)
          tokens.set(line, row);
      });
    }
  }
  return tokens;
}
function useDiffTokens(hunks, filename) {
  const [tokens, setTokens] = useState(NO_TOKENS);
  const language = languageOf(filename);
  useEffect(() => {
    if (!language || hunks.reduce((sum, hunk) => sum + hunk.length, 0) > MAX_LINES)
      return;
    let active = true;
    tokenizeDiff(hunks, language).then((next) => {
      if (active)
        setTokens(next);
    }, (error) => {
      console.error("[diff] highlighting failed", error);
    });
    return () => {
      active = false;
    };
  }, [hunks, language]);
  return tokens;
}

export { useDiffTokens };
