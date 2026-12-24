// src/components/assistant-ui/utils/codeHighlighter.ts
import {
  createCssVariablesTheme,
  createHighlighterCore
} from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
var semanticCodeTheme = createCssVariablesTheme({
  name: "assistant-ui-semantic",
  variablePrefix: "--assistant-code-",
  variableDefaults: {
    foreground: "var(--foreground)",
    background: "var(--secondary)",
    "token-constant": "var(--warning)",
    "token-string": "var(--success)",
    "token-comment": "var(--muted-foreground)",
    "token-keyword": "var(--primary)",
    "token-parameter": "var(--foreground)",
    "token-function": "var(--primary)",
    "token-string-expression": "var(--success)",
    "token-punctuation": "var(--muted-foreground)",
    "token-link": "var(--primary)",
    "ansi-black": "var(--foreground)",
    "ansi-red": "var(--destructive)",
    "ansi-green": "var(--success)",
    "ansi-yellow": "var(--warning)",
    "ansi-blue": "var(--primary)",
    "ansi-magenta": "var(--primary)",
    "ansi-cyan": "var(--foreground)",
    "ansi-white": "var(--foreground)",
    "ansi-bright-black": "var(--muted-foreground)",
    "ansi-bright-red": "var(--destructive)",
    "ansi-bright-green": "var(--success)",
    "ansi-bright-yellow": "var(--warning)",
    "ansi-bright-blue": "var(--primary)",
    "ansi-bright-magenta": "var(--primary)",
    "ansi-bright-cyan": "var(--foreground)",
    "ansi-bright-white": "var(--foreground)"
  }
});
var namedEngines = {
  javascript: () => createJavaScriptRegexEngine(),
  oniguruma: () => import("shiki/engine/oniguruma").then(({ createOnigurumaEngine }) => createOnigurumaEngine(import("shiki/wasm")))
};
var namedEngineKeys = { javascript: {}, oniguruma: {} };
var highlighters = new WeakMap;
function getHighlighter(engine) {
  const key = typeof engine === "string" ? namedEngineKeys[engine] : engine;
  const cached = highlighters.get(key);
  if (cached)
    return cached;
  const highlighter = createHighlighterCore({
    engine: typeof engine === "string" ? namedEngines[engine]() : engine
  });
  highlighters.set(key, highlighter);
  highlighter.catch(() => highlighters.delete(key));
  return highlighter;
}
function findBundled(bundle, id) {
  return Object.hasOwn(bundle, id) ? bundle[id] : undefined;
}

export { semanticCodeTheme, getHighlighter, findBundled };
