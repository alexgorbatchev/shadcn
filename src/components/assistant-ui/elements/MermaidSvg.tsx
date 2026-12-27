import { useCallback, useLayoutEffect, useState, type JSX } from "react";
import { cn } from "../../../utils/cn.js";
import { prepareMermaidSvg } from "../utils/prepareMermaidSvg.js";

interface IMermaidSvgProps {
  svg: string;
  isExpanded?: boolean;
}

export function MermaidSvg({ svg, isExpanded = false }: IMermaidSvgProps): JSX.Element {
  const [root, setRoot] = useState<ShadowRoot | null>(null);
  const attach = useCallback((host: HTMLDivElement | null) => {
    if (host) setRoot(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);
  useLayoutEffect(() => {
    if (!root) return;
    const layout = new CSSStyleSheet();
    layout.replaceSync(
      isExpanded
        ? "svg { display: block; width: 100%; height: 100%; max-width: none !important; }"
        : "svg { display: block; max-width: 100%; height: auto; margin-inline: auto; }",
    );
    root.adoptedStyleSheets = [layout];
    // This is a native SVG renderer integration. Shadow DOM scopes the complete
    // maintained stylesheet and fragment IDs without rewriting its selectors.
    root.replaceChildren(prepareMermaidSvg(svg, root.ownerDocument));
    return () => {
      root.replaceChildren();
      root.adoptedStyleSheets = [];
    };
  }, [root, svg, isExpanded]);
  return (
    <div data-testid="MermaidSvg" ref={attach} className={cn(isExpanded ? "size-full" : "overflow-x-auto p-panel")} />
  );
}
