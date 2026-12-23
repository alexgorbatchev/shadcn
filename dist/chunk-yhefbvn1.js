import {
  cn2
} from "./chunk-hfz4zr92.js";

// src/components/assistant-ui/elements/ShikiHighlighter.tsx
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useShikiHighlighter } from "react-shiki/core";
import {
  createHighlighterCore,
  createCssVariablesTheme,
  guessEmbeddedLanguages
} from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import { bundledLanguages } from "shiki/langs";
import { bundledThemes } from "shiki/themes";
import { jsx, Fragment } from "react/jsx-runtime";
var containerClassName = "aui-shiki-base";
var codeClassName = "overflow-x-auto rounded-b-md border border-t-0 border-border/50 p-2 font-mono text-base leading-relaxed";
var assistantUiCodeTransformer = {
  name: "assistant-ui:code-surface",
  pre(node) {
    this.addClassToHast(node, codeClassName);
    return node;
  }
};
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
var PlainCode = ({ code }) => /* @__PURE__ */ jsx("pre", {
  className: cn2(codeClassName, "bg-secondary text-foreground"),
  children: /* @__PURE__ */ jsx("code", {
    children: code
  })
});
var createHighlightedLinesTransformer = (highlightLines) => {
  const highlightedLines = new Set(highlightLines);
  return {
    name: "assistant-ui:highlight-lines",
    line(node, line) {
      if (highlightedLines.has(line)) {
        node.tagName = "mark";
        this.addClassToHast(node, "highlighted bg-inherit text-inherit outline outline-1 outline-primary");
      }
      return node;
    }
  };
};
var namedEngines = {
  javascript: () => createJavaScriptRegexEngine(),
  oniguruma: () => import("shiki/engine/oniguruma").then(({ createOnigurumaEngine }) => createOnigurumaEngine(import("shiki/wasm")))
};
var namedEngineKeys = { javascript: {}, oniguruma: {} };
var highlighters = new WeakMap;
var attemptedLoads = new WeakMap;
var getHighlighter = (engine) => {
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
};
var findBundled = (bundle, id) => Object.hasOwn(bundle, id) ? bundle[id] : undefined;
var findPendingLoad = (highlighter, { code, language, theme, options }) => {
  const attempted = attemptedLoads.get(highlighter);
  const loadedLangs = highlighter.getLoadedLanguages();
  const loadedThemes = highlighter.getLoadedThemes();
  const pending = { key: "", inputs: [], langs: [], themes: [] };
  const isPending = (input, id, loaded) => !loaded.includes(id) && !attempted?.has(input);
  const track = (input, id) => {
    pending.inputs.push(input);
    pending.key += `${id}|`;
  };
  const addBundledLanguage = (lang) => {
    const id = lang.trim();
    const target = Object.entries(options.langAlias ?? {}).find(([alias]) => alias.toLowerCase() === id.toLowerCase())?.[1] ?? id;
    const bundled = findBundled(bundledLanguages, target);
    if (!bundled || !isPending(target, target, loadedLangs))
      return;
    pending.langs.push(bundled);
    track(target, target);
  };
  for (const lang of [
    language,
    ...[options.preloadLanguages ?? []].flat(),
    ...[options.customLanguages ?? []].flat()
  ]) {
    if (!lang)
      continue;
    if (typeof lang === "string") {
      addBundledLanguage(lang);
    } else if ("scopeName" in lang) {
      if (!isPending(lang, lang.name, loadedLangs))
        continue;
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
  const themes = typeof theme === "string" || "tokenColors" in theme || "settings" in theme ? [theme] : Object.values(theme);
  for (const name of themes) {
    if (typeof name !== "string")
      continue;
    const bundled = findBundled(bundledThemes, name);
    if (!bundled || !isPending(name, name, loadedThemes))
      continue;
    pending.themes.push(bundled);
    track(name, name);
  }
  return pending;
};
var useEngineHighlighter = (engine, props) => {
  const [resolved, setResolved] = useState();
  const [, rerender] = useReducer((count) => count + 1, 0);
  const [failedKey, setFailedKey] = useState();
  useEffect(() => {
    let active = true;
    getHighlighter(engine).then((highlighter) => {
      if (active)
        setResolved({ engine, highlighter });
    }, (error) => {
      console.error("[shiki-highlighter] highlighter failed", error);
    });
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
    if (!highlighter || !load?.key)
      return;
    const attempted = attemptedLoads.get(highlighter) ?? new Set;
    attemptedLoads.set(highlighter, attempted);
    Promise.all([highlighter.loadLanguage(...load.langs), highlighter.loadTheme(...load.themes)]).then(() => {
      for (const input of load.inputs)
        attempted.add(input);
      rerender();
    }, (error) => {
      console.error("[shiki-highlighter] loading failed", error);
      setFailedKey(load.key);
    });
  }, [highlighter, pending?.key]);
  return pending?.key === "" || pending?.key === failedKey ? highlighter : undefined;
};
var ShikiCode = ({ code, language, theme, options }) => {
  const highlighted = useShikiHighlighter(code, language, theme, {
    ...options,
    defaultColor: "light-dark()"
  });
  return /* @__PURE__ */ jsx(Fragment, {
    children: highlighted ?? /* @__PURE__ */ jsx(PlainCode, {
      code
    })
  });
};
var EngineCode = ({ engine, ...props }) => {
  const highlighter = useEngineHighlighter(engine, props);
  if (!highlighter)
    return /* @__PURE__ */ jsx(PlainCode, {
      code: props.code
    });
  return /* @__PURE__ */ jsx(ShikiCode, {
    ...props,
    options: { ...props.options, highlighter }
  });
};
var HighlightedCode = (props) => {
  const { engine = "javascript", highlighter, ...options } = props.options;
  if (highlighter)
    return /* @__PURE__ */ jsx(ShikiCode, {
      ...props
    });
  return /* @__PURE__ */ jsx(EngineCode, {
    ...props,
    options,
    engine
  });
};
function ShikiHighlighter2({
  code,
  language,
  theme = semanticCodeTheme,
  addDefaultStyles: _addDefaultStyles,
  showLanguage: _showLanguage,
  delay = 150,
  streaming = false,
  highlightLines,
  ...options
}) {
  const trimmed = code.trim();
  const highlightKey = highlightLines?.join(",") ?? "";
  const callerTransformers = options.transformers;
  const transformers = useMemo(() => highlightKey ? [
    assistantUiCodeTransformer,
    ...callerTransformers ?? [],
    createHighlightedLinesTransformer(highlightKey.split(",").map(Number))
  ] : [assistantUiCodeTransformer, ...callerTransformers ?? []], [highlightKey, callerTransformers]);
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "ShikiHighlighter",
    className: cn2(containerClassName, streaming && "aui-shiki-streaming"),
    children: streaming ? /* @__PURE__ */ jsx(PlainCode, {
      code: trimmed
    }) : /* @__PURE__ */ jsx(HighlightedCode, {
      code: trimmed,
      language,
      theme,
      options: transformers ? { ...options, delay, transformers } : { ...options, delay }
    })
  });
}
ShikiHighlighter2.displayName = "ShikiHighlighter";

export { ShikiHighlighter2 };
