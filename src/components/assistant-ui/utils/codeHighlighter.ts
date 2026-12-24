import {
  createCssVariablesTheme,
  createHighlighterCore,
  type HighlighterCore,
  type HighlighterCoreOptions,
} from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

type EngineInstance = NonNullable<HighlighterCoreOptions["engine"]>;
export type CodeEngine = "javascript" | "oniguruma" | EngineInstance;

/** Colours code from the theme's tokens, so highlighted code follows the palette and preset. */
export const semanticCodeTheme = createCssVariablesTheme({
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
    "ansi-bright-white": "var(--foreground)",
  },
});

const namedEngines = {
  javascript: () => createJavaScriptRegexEngine(),
  oniguruma: () =>
    import("shiki/engine/oniguruma").then(({ createOnigurumaEngine }) => createOnigurumaEngine(import("shiki/wasm"))),
};
const namedEngineKeys = { javascript: {}, oniguruma: {} };
const highlighters = new WeakMap<object, Promise<HighlighterCore>>();

/**
 * Keeps one Shiki highlighter per RegExp engine, unlike react-shiki's page-wide singleton, so an explicit `engine` is
 * honored. The JavaScript engine is the default because the Oniguruma engine compiles WebAssembly, which a Content
 * Security Policy without 'wasm-unsafe-eval' blocks.
 */
export function getHighlighter(engine: CodeEngine): Promise<HighlighterCore> {
  const key = typeof engine === "string" ? namedEngineKeys[engine] : engine;
  const cached = highlighters.get(key);
  if (cached) return cached;
  const highlighter = createHighlighterCore({
    engine: typeof engine === "string" ? namedEngines[engine]() : engine,
  });
  highlighters.set(key, highlighter);
  highlighter.catch(() => highlighters.delete(key));
  return highlighter;
}

export function findBundled<T>(bundle: Record<string, T>, id: string): T | undefined {
  return Object.hasOwn(bundle, id) ? bundle[id] : undefined;
}
