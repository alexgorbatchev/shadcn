import { isValidElement, type PropsWithChildren, type ReactElement } from "react";
import PrismLight from "react-syntax-highlighter/dist/esm/prism-light";
import css from "react-syntax-highlighter/dist/esm/languages/prism/css";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import { CopyButton } from "../../src/components/CopyButton";
import { semanticPrismTheme } from "../../src/components/assistant-ui/utils/semanticPrismTheme";
import { ScrollableExample } from "../../src/components/stories/ScrollableExample";

PrismLight.registerLanguage("css", css);
PrismLight.registerLanguage("tsx", tsx);

/** MDX wraps fenced code in a pre. Give the highlighted example one scroll viewport and keep Copy beside it. */
export function DocsCodeBlock({ children }: PropsWithChildren): ReactElement {
  if (
    !isValidElement<PropsWithChildren<{ className?: string }>>(children) ||
    typeof children.props.children !== "string"
  ) {
    return <pre>{children}</pre>;
  }

  const code = children.props.children.trimEnd();
  const language = children.props.className?.replace(/^language-/, "") ?? "text";
  return (
    <div className="sb-unstyled my-4 min-w-0">
      <ScrollableExample label="Code example" hint="Scroll sideways for the full example">
        <PrismLight
          language={language}
          style={semanticPrismTheme}
          className="m-0 w-max min-w-full rounded-md p-3 text-sm"
        >
          {code}
        </PrismLight>
      </ScrollableExample>
      <div className="mt-2 flex justify-end">
        <CopyButton size="sm" hitArea="large" value={code} />
      </div>
    </div>
  );
}
