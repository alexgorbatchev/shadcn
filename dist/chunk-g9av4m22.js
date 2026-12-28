import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-n55bgxnb.js";
import {
  Dialog2,
  DialogTrigger2,
  DialogContent2,
  DialogTitle2
} from "./chunk-19yk085g.js";
import {
  DiagramViewerFrame
} from "./chunk-tqnbqst4.js";

// src/components/assistant-ui/elements/MermaidSvg.tsx
import { useCallback, useLayoutEffect, useState } from "react";

// src/components/assistant-ui/utils/prepareMermaidSvg.ts
function prepareMermaidSvg(svg, ownerDocument) {
  const parsed = new DOMParser().parseFromString(svg, "image/svg+xml");
  const root = parsed.documentElement;
  if (!(root instanceof SVGSVGElement))
    throw new Error("Mermaid returned an invalid SVG document.");
  const detached = ownerDocument.implementation.createHTMLDocument();
  for (const source of root.querySelectorAll("style")) {
    const style = detached.createElement("style");
    style.textContent = source.textContent;
    detached.head.append(style);
    const sheet = style.sheet;
    if (!sheet)
      throw new Error("The browser could not parse Mermaid's stylesheet.");
    for (let index = sheet.cssRules.length - 1;index >= 0; index--) {
      if (sheet.cssRules[index] instanceof CSSImportRule)
        sheet.deleteRule(index);
    }
    source.textContent = Array.from(sheet.cssRules, (rule) => rule.cssText).join(`
`);
    style.remove();
  }
  return ownerDocument.importNode(root, true);
}

// src/components/assistant-ui/elements/MermaidSvg.tsx
import { jsx } from "react/jsx-runtime";
function MermaidSvg({ svg, isExpanded = false }) {
  const [root, setRoot] = useState(null);
  const attach = useCallback((host) => {
    if (host)
      setRoot(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);
  useLayoutEffect(() => {
    if (!root)
      return;
    const layout = new CSSStyleSheet;
    layout.replaceSync(isExpanded ? "svg { display: block; width: 100%; height: 100%; max-width: none !important; }" : "svg { display: block; max-width: 100%; height: auto; margin-inline: auto; }");
    root.adoptedStyleSheets = [layout];
    root.replaceChildren(prepareMermaidSvg(svg, root.ownerDocument));
    return () => {
      root.replaceChildren();
      root.adoptedStyleSheets = [];
    };
  }, [root, svg, isExpanded]);
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "MermaidSvg",
    ref: attach,
    className: cn2(isExpanded ? "size-full" : "overflow-x-auto p-panel")
  });
}

// src/components/assistant-ui/elements/MermaidZoom.tsx
import { Maximize2Icon } from "lucide-react";
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
function MermaidZoom2({ svg, children }) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "MermaidZoom",
    className: "relative",
    children: [
      children,
      /* @__PURE__ */ jsxs(Dialog2, {
        children: [
          /* @__PURE__ */ jsx2("div", {
            className: "absolute end-2 top-3 rounded-sm bg-card",
            children: /* @__PURE__ */ jsx2(DialogTrigger2, {
              render: /* @__PURE__ */ jsx2(Button2, {
                variant: "secondary",
                size: "icon",
                hitArea: "large",
                "aria-label": "Expand diagram"
              }),
              children: /* @__PURE__ */ jsx2(Maximize2Icon, {
                "aria-hidden": "true"
              })
            })
          }),
          /* @__PURE__ */ jsxs(DialogContent2, {
            size: "fullscreen",
            "aria-describedby": undefined,
            children: [
              /* @__PURE__ */ jsx2(DialogTitle2, {
                children: "Diagram"
              }),
              /* @__PURE__ */ jsx2(DiagramViewerFrame, {
                svg,
                label: "Diagram",
                defaultZoom: "fit",
                showZoomControl: true,
                surface: /* @__PURE__ */ jsx2(MermaidSvg, {
                  svg,
                  isExpanded: true
                })
              })
            ]
          })
        ]
      })
    ]
  });
}

export { MermaidSvg, MermaidZoom2 };
