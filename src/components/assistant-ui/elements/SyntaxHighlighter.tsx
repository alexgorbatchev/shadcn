import { useMemo, type JSX } from "react";
import { semanticPrismTheme } from "../utils/semanticPrismTheme.js";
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
