import {
  Skeleton2
} from "./chunk-fn26g8xg.js";
import {
  MermaidSvg,
  MermaidZoom2
} from "./chunk-c6ak1655.js";

// src/components/assistant-ui/elements/MermaidDiagram.tsx
import { useMemo } from "react";
import { renderMermaidSVG } from "beautiful-mermaid";
import { jsx, jsxs } from "react/jsx-runtime";
function MermaidDiagram3({ code, streaming = false }) {
  const svg = useMemo(() => {
    if (streaming)
      return;
    try {
      const rendered = renderMermaidSVG(code, {
        bg: "var(--background)",
        fg: "var(--foreground)",
        muted: "var(--muted-foreground)",
        border: "var(--border)",
        accent: "var(--primary)",
        surface: "var(--secondary)",
        font: "JetBrains Mono Variable",
        transparent: true
      });
      const lines = code.split(`
`).map((line) => line.trim()).filter((line) => line && !line.startsWith("%%"));
      const hasDanglingLink = /^(?:graph|flowchart)\b/i.test(lines[0] ?? "") && lines.slice(1).some((line) => /(?:--|==|-\.|~~)[-.=~]*[>ox]?\s*(?:\|[^|]*\|)?$/.test(line));
      return /^<svg\b[^>]*\swidth="0"/.test(rendered) || hasDanglingLink ? null : rendered;
    } catch {
      return null;
    }
  }, [code, streaming]);
  if (svg === undefined)
    return /* @__PURE__ */ jsx("div", {
      "data-testid": "MermaidDiagram",
      role: "status",
      "aria-label": "Rendering diagram",
      children: /* @__PURE__ */ jsx(Skeleton2, {
        className: "h-32 w-full"
      })
    });
  if (svg === null)
    return /* @__PURE__ */ jsxs("div", {
      "data-testid": "MermaidDiagram",
      className: "rounded-sm border border-border bg-muted",
      children: [
        /* @__PURE__ */ jsx("pre", {
          className: "overflow-x-auto p-panel text-sm",
          children: /* @__PURE__ */ jsx("code", {
            children: code.trim()
          })
        }),
        /* @__PURE__ */ jsx("p", {
          className: "border-t border-border px-panel py-control-y text-sm text-muted-foreground",
          children: "diagram could not be rendered"
        })
      ]
    });
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "MermaidDiagram",
    className: "rounded-sm border border-border bg-card",
    children: /* @__PURE__ */ jsx(MermaidZoom2, {
      svg,
      children: /* @__PURE__ */ jsx(MermaidSvg, {
        svg
      })
    })
  });
}

export { MermaidDiagram3 };
