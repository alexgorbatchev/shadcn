import { useMemo, type CSSProperties, type JSX } from "react";
import { PrismAsyncLight } from "react-syntax-highlighter";
import { makePrismAsyncLightSyntaxHighlighter } from "@assistant-ui/react-syntax-highlighter";
import type { SyntaxHighlighterProps } from "@assistant-ui/react-markdown";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import python from "react-syntax-highlighter/dist/esm/languages/prism/python";
PrismAsyncLight.registerLanguage("js", tsx);
PrismAsyncLight.registerLanguage("jsx", tsx);
PrismAsyncLight.registerLanguage("ts", tsx);
PrismAsyncLight.registerLanguage("tsx", tsx);
PrismAsyncLight.registerLanguage("python", python);
const syntaxHighlighterCustomStyle = {
  background: "var(--secondary)",
  color: "var(--foreground)",
  border: 0,
  borderRadius: 0,
  margin: 0,
  width: "100%",
  padding: "8px",
  // The frame around the block clips anything drawn outside it.
  outlineOffset: "-2px",
};
const semanticPrismTheme: Record<string, CSSProperties> = {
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
  variable: { color: "var(--foreground)" },
};
const SemanticSyntaxHighlighter = makePrismAsyncLightSyntaxHighlighter({
  style: semanticPrismTheme,
  customStyle: syntaxHighlighterCustomStyle,
});
type HighlighterComponents = SyntaxHighlighterProps["components"];

/**
 * Markdown memoizes its `pre` and `code` by their source node alone. The node stays the same when the tokens arrive
 * after the first render, so leaving it out is what lets the coloured code replace the plain code.
 */
function withoutSourceNode({ Pre, Code }: HighlighterComponents): HighlighterComponents {
  return {
    Pre: (props) => <Pre {...props} node={undefined} />,
    Code: (props) => <Code {...props} node={undefined} />,
  };
}

export function SyntaxHighlighter({ components, ...props }: SyntaxHighlighterProps): JSX.Element {
  const tokenComponents = useMemo(() => withoutSourceNode(components), [components]);
  return (
    <div
      data-testid="SyntaxHighlighter"
      className="overflow-hidden rounded-md border border-border/50 [.aui-code-header-root+&]:rounded-t-none [.aui-code-header-root+&]:border-t-0"
    >
      <SemanticSyntaxHighlighter {...props} components={tokenComponents} />
    </div>
  );
}
