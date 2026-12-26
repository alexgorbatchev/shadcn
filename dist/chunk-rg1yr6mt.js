// src/components/assistant-ui/elements/SyntaxHighlighter.tsx
import { useMemo } from "react";

// src/components/assistant-ui/utils/semanticPrismTheme.ts
var semanticPrismTheme = {
  'code[class*="language-"]': { color: "var(--foreground)", background: "var(--secondary)" },
  'pre[class*="language-"]': { color: "var(--foreground)", background: "var(--secondary)" },
  comment: { color: "var(--muted-foreground)" },
  prolog: { color: "var(--muted-foreground)" },
  doctype: { color: "var(--muted-foreground)" },
  cdata: { color: "var(--muted-foreground)" },
  punctuation: { color: "var(--muted-foreground)" },
  property: { color: "var(--primary)" },
  tag: { color: "var(--primary)" },
  boolean: { color: "var(--warning)" },
  number: { color: "var(--warning)" },
  constant: { color: "var(--warning)" },
  symbol: { color: "var(--warning)" },
  deleted: { color: "var(--destructive)" },
  selector: { color: "var(--success)" },
  "attr-name": { color: "var(--primary)" },
  string: { color: "var(--success)" },
  char: { color: "var(--success)" },
  builtin: { color: "var(--primary)" },
  inserted: { color: "var(--success)" },
  operator: { color: "var(--foreground)" },
  entity: { color: "var(--foreground)" },
  url: { color: "var(--primary)" },
  atrule: { color: "var(--primary)" },
  "attr-value": { color: "var(--success)" },
  keyword: { color: "var(--primary)" },
  function: { color: "var(--primary)" },
  "class-name": { color: "var(--primary)" },
  regex: { color: "var(--warning)" },
  important: { color: "var(--warning)" },
  variable: { color: "var(--foreground)" }
};

// src/components/assistant-ui/elements/SyntaxHighlighter.tsx
import { PrismAsyncLight } from "react-syntax-highlighter";
import { makePrismAsyncLightSyntaxHighlighter } from "@assistant-ui/react-syntax-highlighter";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import python from "react-syntax-highlighter/dist/esm/languages/prism/python";
import { jsx } from "react/jsx-runtime";
PrismAsyncLight.registerLanguage("js", tsx);
PrismAsyncLight.registerLanguage("jsx", tsx);
PrismAsyncLight.registerLanguage("ts", tsx);
PrismAsyncLight.registerLanguage("tsx", tsx);
PrismAsyncLight.registerLanguage("python", python);
var syntaxHighlighterCustomStyle = {
  background: "var(--secondary)",
  color: "var(--foreground)",
  border: 0,
  borderRadius: 0,
  margin: 0,
  width: "100%",
  padding: "8px",
  outlineOffset: "-2px"
};
var SemanticSyntaxHighlighter = makePrismAsyncLightSyntaxHighlighter({
  style: semanticPrismTheme,
  customStyle: syntaxHighlighterCustomStyle
});
function withoutSourceNode({ Pre, Code }) {
  return {
    Pre: (props) => /* @__PURE__ */ jsx(Pre, {
      ...props,
      node: undefined
    }),
    Code: (props) => /* @__PURE__ */ jsx(Code, {
      ...props,
      node: undefined
    })
  };
}
function SyntaxHighlighter2({ components, ...props }) {
  const tokenComponents = useMemo(() => withoutSourceNode(components), [components]);
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "SyntaxHighlighter",
    className: "overflow-hidden rounded-md border border-border/50 [.aui-code-header-root+&]:rounded-t-none [.aui-code-header-root+&]:border-t-0",
    children: /* @__PURE__ */ jsx(SemanticSyntaxHighlighter, {
      ...props,
      components: tokenComponents
    })
  });
}

export { SyntaxHighlighter2 };
