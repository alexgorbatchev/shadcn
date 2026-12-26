import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-s38pbnez.js";
import {
  Dialog2,
  DialogTrigger2,
  DialogContent2,
  DialogTitle2
} from "./chunk-k8en0hy4.js";

// src/components/assistant-ui/elements/MermaidZoom.tsx
import { useRef, useState as useState2 } from "react";
import { Maximize2Icon, MinusIcon, PlusIcon, RotateCcwIcon } from "lucide-react";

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
    layout.replaceSync(`svg { display: block; max-width: 100%; height: auto; margin-inline: auto; ${isExpanded ? "max-height: 80dvh;" : ""} }`);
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
    className: cn2(isExpanded ? "flex h-full w-full items-center justify-center" : "overflow-x-auto p-panel")
  });
}

// src/components/assistant-ui/elements/MermaidZoom.tsx
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
var INITIAL_TRANSFORM = { x: 0, y: 0, scale: 1 };
function MermaidZoom2({ svg, children }) {
  const [isOpen, setIsOpen] = useState2(false);
  const [transform, setTransform] = useState2(INITIAL_TRANSFORM);
  const viewportRef = useRef(null);
  const dragRef = useRef(null);
  const zoomBy = (factor, x, y) => {
    const cx = x ?? (viewportRef.current?.clientWidth ?? 0) / 2;
    const cy = y ?? (viewportRef.current?.clientHeight ?? 0) / 2;
    setTransform((current) => {
      const scale = Math.min(4, Math.max(0.5, current.scale * factor));
      const ratio = scale / current.scale;
      return { scale, x: cx - (cx - current.x) * ratio, y: cy - (cy - current.y) * ratio };
    });
  };
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "MermaidZoom",
    className: "relative",
    children: [
      children,
      /* @__PURE__ */ jsxs(Dialog2, {
        open: isOpen,
        onOpenChange: (open) => {
          setIsOpen(open);
          if (!open) {
            setTransform(INITIAL_TRANSFORM);
            dragRef.current = null;
          }
        },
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
            children: [
              /* @__PURE__ */ jsx2(DialogTitle2, {
                className: "sr-only",
                children: "Diagram"
              }),
              /* @__PURE__ */ jsxs("div", {
                className: "flex items-center gap-control-gap",
                children: [
                  /* @__PURE__ */ jsx2(Button2, {
                    variant: "secondary",
                    size: "icon-sm",
                    "aria-label": "Zoom in",
                    disabled: transform.scale >= 4,
                    onClick: () => zoomBy(1.25),
                    children: /* @__PURE__ */ jsx2(PlusIcon, {
                      "aria-hidden": "true"
                    })
                  }),
                  /* @__PURE__ */ jsx2(Button2, {
                    variant: "secondary",
                    size: "icon-sm",
                    "aria-label": "Zoom out",
                    disabled: transform.scale <= 0.5,
                    onClick: () => zoomBy(0.8),
                    children: /* @__PURE__ */ jsx2(MinusIcon, {
                      "aria-hidden": "true"
                    })
                  }),
                  /* @__PURE__ */ jsx2(Button2, {
                    variant: "secondary",
                    size: "icon-sm",
                    "aria-label": "Reset zoom",
                    onClick: () => setTransform(INITIAL_TRANSFORM),
                    children: /* @__PURE__ */ jsx2(RotateCcwIcon, {
                      "aria-hidden": "true"
                    })
                  }),
                  /* @__PURE__ */ jsxs("output", {
                    "aria-label": "Zoom level",
                    className: "text-sm tabular-nums",
                    children: [
                      Math.round(transform.scale * 100),
                      "%"
                    ]
                  })
                ]
              }),
              /* @__PURE__ */ jsx2("div", {
                ref: viewportRef,
                className: "h-[70dvh] w-full touch-none overflow-hidden cursor-grab active:cursor-grabbing",
                onWheel: (event) => {
                  const viewport = viewportRef.current;
                  if (!viewport)
                    return;
                  const rect = viewport.getBoundingClientRect();
                  zoomBy(Math.exp(-event.deltaY * 0.0015), event.clientX - rect.left, event.clientY - rect.top);
                },
                onPointerDown: (event) => {
                  if (event.button !== 0)
                    return;
                  event.currentTarget.setPointerCapture(event.pointerId);
                  dragRef.current = {
                    startX: event.clientX,
                    startY: event.clientY,
                    originX: transform.x,
                    originY: transform.y
                  };
                },
                onPointerMove: (event) => {
                  const drag = dragRef.current;
                  if (!drag)
                    return;
                  setTransform((current) => ({
                    ...current,
                    x: drag.originX + event.clientX - drag.startX,
                    y: drag.originY + event.clientY - drag.startY
                  }));
                },
                onPointerUp: () => {
                  dragRef.current = null;
                },
                onPointerCancel: () => {
                  dragRef.current = null;
                },
                children: /* @__PURE__ */ jsx2("div", {
                  className: "h-full w-full origin-top-left",
                  style: { transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})` },
                  children: /* @__PURE__ */ jsx2(MermaidSvg, {
                    svg,
                    isExpanded: true
                  })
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
