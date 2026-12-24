import { useEffect, useMemo, useReducer, useRef, useState, type FC, type JSX } from "react";
import { useShikiHighlighter, type ShikiHighlighterProps as ReactShikiHighlighterProps } from "react-shiki/core";
import { guessEmbeddedLanguages, type HighlighterCore, type LanguageInput, type ThemeInput } from "shiki/core";
import { bundledLanguages } from "shiki/langs";
import { bundledThemes } from "shiki/themes";
import { cn } from "../../../utils/cn.js";
import { findBundled, getHighlighter, semanticCodeTheme, type CodeEngine } from "../utils/codeHighlighter.js";
/**
 * Props for the ShikiHighlighter component
 */
export type ShikiHighlighterProps = Omit<ReactShikiHighlighterProps, "children" | "theme" | "className" | "style"> & {
  theme?: ReactShikiHighlighterProps["theme"];
  code: string;
  highlightLines?: readonly number[] | undefined;
  /** Skips tokenization and renders the plain code while `true`. */
  streaming?: boolean;
};
const containerClassName = "aui-shiki-base";
const codeClassName =
  "overflow-x-auto rounded-md border border-border/50 p-2 font-mono text-base leading-relaxed focus-visible:-outline-offset-2 in-[.aui-code-header-root+*]:rounded-t-none in-[.aui-code-header-root+*]:border-t-0";
const assistantUiCodeTransformer: NonNullable<ReactShikiHighlighterProps["transformers"]>[number] = {
  name: "assistant-ui:code-surface",
  pre(node) {
    this.addClassToHast(node, codeClassName);
    return node;
  },
};
type PlainCodeProps = {
  code: string;
};
const PlainCode: FC<PlainCodeProps> = ({ code }) => (
  <pre className={cn(codeClassName, "bg-secondary text-foreground")}>
    <code>{code}</code>
  </pre>
);
const createHighlightedLinesTransformer = (
  highlightLines: readonly number[],
): NonNullable<ReactShikiHighlighterProps["transformers"]>[number] => {
  const highlightedLines = new Set(highlightLines);
  return {
    name: "assistant-ui:highlight-lines",
    line(node, line) {
      if (highlightedLines.has(line)) {
        node.tagName = "mark";
        this.addClassToHast(node, "highlighted bg-inherit text-inherit outline outline-1 outline-primary");
      }
      return node;
    },
  };
};
type HighlighterOptions = Omit<ReactShikiHighlighterProps, "children" | "language" | "theme">;
type CodeProps = {
  code: string;
  language: ShikiHighlighterProps["language"];
  theme: NonNullable<ShikiHighlighterProps["theme"]>;
  options: HighlighterOptions;
};
const attemptedLoads = new WeakMap<HighlighterCore, Set<unknown>>();
type PendingLoad = {
  key: string;
  inputs: unknown[];
  langs: LanguageInput[];
  themes: ThemeInput[];
};
const findPendingLoad = (highlighter: HighlighterCore, { code, language, theme, options }: CodeProps): PendingLoad => {
  const attempted = attemptedLoads.get(highlighter);
  const loadedLangs = highlighter.getLoadedLanguages();
  const loadedThemes = highlighter.getLoadedThemes();
  const pending: PendingLoad = { key: "", inputs: [], langs: [], themes: [] };
  const isPending = (input: unknown, id: string, loaded: string[]) => !loaded.includes(id) && !attempted?.has(input);
  const track = (input: unknown, id: string) => {
    pending.inputs.push(input);
    pending.key += `${id}|`;
  };
  const addBundledLanguage = (lang: string) => {
    const id = lang.trim();
    const target =
      Object.entries(options.langAlias ?? {}).find(([alias]) => alias.toLowerCase() === id.toLowerCase())?.[1] ?? id;
    const bundled = findBundled(bundledLanguages, target);
    if (!bundled || !isPending(target, target, loadedLangs)) return;
    pending.langs.push(bundled);
    track(target, target);
  };
  for (const lang of [
    language,
    ...[options.preloadLanguages ?? []].flat(),
    ...[options.customLanguages ?? []].flat(),
  ]) {
    if (!lang) continue;
    if (typeof lang === "string") {
      addBundledLanguage(lang);
    } else if ("scopeName" in lang) {
      if (!isPending(lang, lang.name, loadedLangs)) continue;
      pending.langs.push(lang);
      track(lang, lang.name);
    } else if (!attempted?.has(lang)) {
      pending.langs.push(lang);
      track(lang, "*");
    }
  }
  if (typeof language === "string") {
    for (const embedded of guessEmbeddedLanguages(code, language)) {
      addBundledLanguage(embedded);
    }
  }
  const themes =
    typeof theme === "string" || "tokenColors" in theme || "settings" in theme ? [theme] : Object.values(theme);
  for (const name of themes) {
    if (typeof name !== "string") continue;
    const bundled = findBundled(bundledThemes, name);
    if (!bundled || !isPending(name, name, loadedThemes)) continue;
    pending.themes.push(bundled);
    track(name, name);
  }
  return pending;
};
type ResolvedHighlighter = {
  engine: CodeEngine;
  highlighter: HighlighterCore;
};
const useEngineHighlighter = (engine: CodeEngine, props: CodeProps) => {
  const [resolved, setResolved] = useState<ResolvedHighlighter>();
  const [, rerender] = useReducer((count: number) => count + 1, 0);
  const [failedKey, setFailedKey] = useState<string>();
  useEffect(() => {
    let active = true;
    getHighlighter(engine).then(
      (highlighter) => {
        if (active) setResolved({ engine, highlighter });
      },
      (error: unknown) => {
        console.error("[shiki-highlighter] highlighter failed", error);
      },
    );
    return () => {
      active = false;
    };
  }, [engine]);
  const highlighter = resolved?.engine === engine ? resolved.highlighter : undefined;
  const pending = highlighter ? findPendingLoad(highlighter, props) : undefined;
  const pendingRef = useRef(pending);
  pendingRef.current = pending;
  useEffect(() => {
    const load = pendingRef.current;
    if (!highlighter || !load?.key) return;
    const attempted = attemptedLoads.get(highlighter) ?? new Set();
    attemptedLoads.set(highlighter, attempted);
    Promise.all([highlighter.loadLanguage(...load.langs), highlighter.loadTheme(...load.themes)]).then(
      () => {
        for (const input of load.inputs) attempted.add(input);
        rerender();
      },
      (error: unknown) => {
        console.error("[shiki-highlighter] loading failed", error);
        setFailedKey(load.key);
      },
    );
  }, [highlighter, pending?.key]);
  return pending?.key === "" || pending?.key === failedKey ? highlighter : undefined;
};
const ShikiCode: FC<CodeProps> = ({ code, language, theme, options }) => {
  const highlighted = useShikiHighlighter(code, language, theme, {
    ...options,
    defaultColor: "light-dark()",
  });
  return <>{highlighted ?? <PlainCode code={code} />}</>;
};
type EngineCodeProps = CodeProps & {
  engine: CodeEngine;
};
const EngineCode: FC<EngineCodeProps> = ({ engine, ...props }) => {
  const highlighter = useEngineHighlighter(engine, props);
  if (!highlighter) return <PlainCode code={props.code} />;
  return <ShikiCode {...props} options={{ ...props.options, highlighter }} />;
};
const HighlightedCode: FC<CodeProps> = (props) => {
  const { engine = "javascript", highlighter, ...options } = props.options;
  if (highlighter) return <ShikiCode {...props} />;
  return <EngineCode {...props} options={options} engine={engine} />;
};
/**
 * ShikiHighlighter component, using react-shiki
 *
 * Skips tokenization while `streaming` and renders the plain code in the
 * same container, so streaming costs no Shiki work and settling is a color
 * change rather than a layout shift.
 */
export function ShikiHighlighter({
  code,
  language,
  theme = semanticCodeTheme,
  // Inert: useShikiHighlighter output has no default styles or language label.
  addDefaultStyles: _addDefaultStyles,
  showLanguage: _showLanguage,
  delay = 150, // the part settles before smooth streaming finishes draining, so code keeps changing for a few frames
  streaming = false,
  highlightLines,
  ...options
}: ShikiHighlighterProps): JSX.Element {
  const trimmed = code.trim();
  const highlightKey = highlightLines?.join(",") ?? "";
  const callerTransformers = options.transformers;
  const transformers = useMemo(
    () =>
      highlightKey
        ? [
            assistantUiCodeTransformer,
            ...(callerTransformers ?? []),
            createHighlightedLinesTransformer(highlightKey.split(",").map(Number)),
          ]
        : [assistantUiCodeTransformer, ...(callerTransformers ?? [])],
    [highlightKey, callerTransformers],
  );
  return (
    <div data-testid="ShikiHighlighter" className={cn(containerClassName, streaming && "aui-shiki-streaming")}>
      {streaming ? (
        <PlainCode code={trimmed} />
      ) : (
        <HighlightedCode
          code={trimmed}
          language={language}
          theme={theme}
          options={transformers ? { ...options, delay, transformers } : { ...options, delay }}
        />
      )}
    </div>
  );
}
ShikiHighlighter.displayName = "ShikiHighlighter";
