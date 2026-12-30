import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  Button2
} from "./chunk-9b8pb1x0.js";
import {
  useElementSize
} from "./chunk-fecmzpgx.js";
import {
  getImageZoomScales2,
  resolveImageZoomScale2,
  getOpeningImageZoom2,
  ImageViewport,
  ImageZoomControl2
} from "./chunk-stm31q9v.js";

// src/components/image-viewer/DiagramViewer.tsx
import { useControlled } from "@base-ui/utils/useControlled";
import { useIsoLayoutEffect as useIsoLayoutEffect2 } from "@base-ui/utils/useIsoLayoutEffect";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import {
  useCallback,
  useMemo,
  useRef as useRef2,
  useState
} from "react";

// src/components/image-viewer/DiagramSurface.tsx
import { useIsoLayoutEffect } from "@base-ui/utils/useIsoLayoutEffect";
import { useId, useRef } from "react";

// src/components/image-viewer/prepareDiagramSvg.ts
function parseLength(value) {
  if (!value)
    return;
  const trimmed = value.trim();
  if (trimmed.endsWith("%"))
    return;
  const parsed = Number.parseFloat(trimmed);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}
function parseViewBox(value) {
  if (!value)
    return;
  const parts = value.trim().split(/[\s,]+/).map(Number);
  if (parts.length !== 4)
    return;
  const width = parts[2];
  const height = parts[3];
  if (width === undefined || height === undefined || !Number.isFinite(width) || !Number.isFinite(height)) {
    return;
  }
  return width > 0 && height > 0 ? { width, height } : undefined;
}
function getDiagramSvgSize2(svg) {
  if (typeof DOMParser === "undefined")
    return;
  const parsed = new DOMParser().parseFromString(svg, "image/svg+xml");
  const root = parsed.documentElement;
  if (root.localName !== "svg")
    return;
  const fromViewBox = parseViewBox(root.getAttribute("viewBox"));
  if (fromViewBox)
    return fromViewBox;
  const width = parseLength(root.getAttribute("width"));
  const height = parseLength(root.getAttribute("height"));
  return width && height ? { width, height } : undefined;
}
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function stripImportRules(root, ownerDocument) {
  const detached = ownerDocument.implementation.createHTMLDocument();
  for (const source of root.querySelectorAll("style")) {
    const style = detached.createElement("style");
    style.textContent = source.textContent;
    detached.head.append(style);
    const sheet = style.sheet;
    if (sheet) {
      for (let index = sheet.cssRules.length - 1;index >= 0; index--) {
        const rule = sheet.cssRules[index];
        if (rule && rule.cssText.trimStart().startsWith("@import"))
          sheet.deleteRule(index);
      }
      source.textContent = Array.from(sheet.cssRules, (rule) => rule.cssText).join(`
`);
    } else {
      source.textContent = (source.textContent ?? "").replace(/@import\s+[^;]+;/gi, "");
    }
    style.remove();
  }
}
function prefixSvgIds(root, prefix) {
  const idMap = new Map;
  const elements = [root, ...Array.from(root.querySelectorAll("[id]"))];
  for (const element of elements) {
    const oldId = element.getAttribute("id");
    if (!oldId || idMap.has(oldId))
      continue;
    const nextId = `${prefix}-${oldId}`;
    idMap.set(oldId, nextId);
    element.setAttribute("id", nextId);
  }
  if (idMap.size === 0)
    return;
  const sortedIds = [...idMap.keys()].sort((a, b) => b.length - a.length);
  const selectorPattern = new RegExp(`#(${sortedIds.map(escapeRegExp).join("|")})(?![A-Za-z0-9_-])`, "g");
  const urlPattern = new RegExp(`url\\(\\s*["']?#(${sortedIds.map(escapeRegExp).join("|")})["']?\\s*\\)`, "g");
  for (const style of root.querySelectorAll("style")) {
    if (!style.textContent)
      continue;
    style.textContent = style.textContent.replace(urlPattern, (_match, id) => `url(#${idMap.get(id) ?? id})`).replace(selectorPattern, (_match, id) => `#${idMap.get(id) ?? id}`);
  }
  for (const element of [root, ...Array.from(root.querySelectorAll("*"))]) {
    for (const attr of Array.from(element.attributes)) {
      if (attr.name === "id")
        continue;
      if (attr.name === "href" || attr.name === "xlink:href") {
        if (attr.value.startsWith("#")) {
          const target = attr.value.slice(1);
          const mapped = idMap.get(target);
          if (mapped)
            element.setAttribute(attr.name, `#${mapped}`);
        }
        continue;
      }
      if (attr.name === "aria-labelledby" || attr.name === "aria-describedby") {
        const replaced = attr.value.split(/\s+/).map((token) => idMap.get(token) ?? token).join(" ");
        if (replaced !== attr.value)
          element.setAttribute(attr.name, replaced);
        continue;
      }
      if (attr.value.includes("url(")) {
        const replaced = attr.value.replace(urlPattern, (_match, id) => `url(#${idMap.get(id) ?? id})`);
        if (replaced !== attr.value)
          element.setAttribute(attr.name, replaced);
      }
    }
  }
}
function prepareDiagramSvg2(svg, ownerDocument, options) {
  const parsed = new DOMParser().parseFromString(svg, "image/svg+xml");
  const root = parsed.documentElement;
  if (root.localName !== "svg")
    throw new Error("Diagram returned an invalid SVG document.");
  stripImportRules(root, ownerDocument);
  prefixSvgIds(root, options.idPrefix);
  const imported = ownerDocument.importNode(root, true);
  if (!(imported instanceof SVGSVGElement))
    throw new Error("Diagram SVG could not be imported.");
  imported.setAttribute("role", "img");
  imported.removeAttribute("aria-roledescription");
  if (options.labelledBy) {
    imported.setAttribute("aria-labelledby", options.labelledBy);
    imported.removeAttribute("aria-label");
  } else if (options.label) {
    imported.setAttribute("aria-label", options.label);
    imported.removeAttribute("aria-labelledby");
  }
  if (options.describedBy)
    imported.setAttribute("aria-describedby", options.describedBy);
  else
    imported.removeAttribute("aria-describedby");
  const size = parseViewBox(imported.getAttribute("viewBox")) ?? {
    width: parseLength(imported.getAttribute("width")) ?? 0,
    height: parseLength(imported.getAttribute("height")) ?? 0
  };
  if (!imported.getAttribute("viewBox") && size.width > 0 && size.height > 0) {
    imported.setAttribute("viewBox", `0 0 ${size.width} ${size.height}`);
  }
  imported.style.display = "block";
  if (options.fit === "fill") {
    imported.setAttribute("width", "100%");
    imported.setAttribute("height", "100%");
    imported.style.maxWidth = "none";
    imported.style.width = "100%";
    imported.style.height = "100%";
  } else {
    imported.removeAttribute("height");
    if (size.width > 0) {
      imported.setAttribute("width", String(size.width));
      imported.style.width = "100%";
      imported.style.maxWidth = `${size.width}px`;
    } else {
      imported.style.maxWidth = "100%";
    }
    imported.style.height = "auto";
    imported.style.marginInline = "auto";
  }
  return imported;
}

// src/components/image-viewer/DiagramSurface.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function assignRef(ref, value) {
  if (!ref)
    return;
  if (typeof ref === "function")
    ref(value);
  else
    ref.current = value;
}
function DiagramSurface2({
  svg,
  label,
  labelledBy,
  describedBy,
  description,
  fit = "inline",
  svgRef
}) {
  const hostRef = useRef(null);
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const descriptionId = `diagram-desc-${rawId}`;
  const effectiveDescribedBy = describedBy ?? (description?.trim() ? descriptionId : undefined);
  useIsoLayoutEffect(() => {
    const host = hostRef.current;
    if (!host)
      return;
    const element = prepareDiagramSvg2(svg, host.ownerDocument, {
      idPrefix: `diagram-${rawId}`,
      label,
      labelledBy,
      describedBy: effectiveDescribedBy,
      fit
    });
    host.replaceChildren(element);
    assignRef(svgRef, element);
    return () => {
      assignRef(svgRef, null);
      host.replaceChildren();
    };
  }, [svg, rawId, label, labelledBy, effectiveDescribedBy, fit, svgRef]);
  return /* @__PURE__ */ jsxs("div", {
    "data-slot": "diagram-surface",
    "data-fit": fit,
    className: cn2("bg-card text-card-foreground", fit === "fill" ? "size-full" : "overflow-x-auto p-panel-sm"),
    children: [
      /* @__PURE__ */ jsx("div", {
        ref: hostRef,
        className: fit === "fill" ? "size-full" : undefined
      }),
      !describedBy && description?.trim() ? /* @__PURE__ */ jsx("span", {
        id: descriptionId,
        className: "sr-only",
        children: description.trim()
      }) : null
    ]
  });
}

// src/components/image-viewer/DiagramViewer.tsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function DiagramViewer2({ svg, description, ...props }) {
  return /* @__PURE__ */ jsx2(DiagramViewerFrame, {
    svg,
    ...props,
    surface: /* @__PURE__ */ jsx2(DiagramSurface2, {
      svg,
      label: props.label,
      description,
      fit: "fill"
    })
  });
}
function DiagramViewerFrame({
  svg,
  surface,
  label,
  naturalSize: naturalSizeProp,
  zoom: zoomProp,
  defaultZoom,
  onZoomChange,
  openingWidth,
  showZoomControl = false,
  toolbar,
  stageRef,
  onStageKeyDown,
  stageKeyShortcuts,
  density
}) {
  const [zoom, setZoomState] = useControlled({
    controlled: zoomProp,
    default: defaultZoom,
    name: "DiagramViewer",
    state: "zoom"
  });
  const center = useRef2({ x: 0.5, y: 0.5 });
  const viewportRef = useRef2(null);
  const toolbarContainerRef = useRef2(null);
  const toolbarRef = useRef2(null);
  const mergedStageRef = useMergedRefs(viewportRef, stageRef);
  const viewportSize = useElementSize(viewportRef);
  const parsedSize = useMemo(() => getDiagramSvgSize2(svg), [svg]);
  const naturalSize = naturalSizeProp ?? parsedSize;
  const [openingZoom, setOpeningZoom] = useState();
  const [toolbarOverflow, setToolbarOverflow] = useState({ left: false, right: false });
  const scales = naturalSize && viewportSize ? getImageZoomScales2(naturalSize, viewportSize) : undefined;
  const hasToolbar = showZoomControl || toolbar !== undefined;
  const updateToolbarOverflow = useCallback(() => {
    const el = toolbarRef.current;
    const outer = toolbarContainerRef.current;
    if (!el) {
      setToolbarOverflow((current) => current.left || current.right ? { left: false, right: false } : current);
      return;
    }
    const availableWidth = outer?.clientWidth ?? el.clientWidth;
    const hasOverflow = el.scrollWidth > availableWidth + 1;
    const left = hasOverflow && el.scrollLeft > 1;
    const right = hasOverflow && el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
    setToolbarOverflow((current) => current.left === left && current.right === right ? current : { left, right });
  }, []);
  useIsoLayoutEffect2(() => {
    const el = toolbarRef.current;
    const outer = toolbarContainerRef.current;
    if (!el)
      return;
    updateToolbarOverflow();
    const observer = new ResizeObserver(updateToolbarOverflow);
    observer.observe(el);
    if (outer)
      observer.observe(outer);
    return () => observer.disconnect();
  }, [hasToolbar, updateToolbarOverflow]);
  const scrollToolbar = (delta) => {
    toolbarRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };
  const toolbarMaskImage = toolbarOverflow.left && toolbarOverflow.right ? "linear-gradient(to right, transparent, black 24px, black calc(100% - 24px), transparent)" : toolbarOverflow.left ? "linear-gradient(to right, transparent, black 24px)" : toolbarOverflow.right ? "linear-gradient(to right, black calc(100% - 24px), transparent)" : undefined;
  useIsoLayoutEffect2(() => {
    if (zoom !== undefined || openingZoom !== undefined || !naturalSize || !viewportSize)
      return;
    const opening = getOpeningImageZoom2(naturalSize, viewportSize, openingWidth);
    const stageHeight = naturalSize.height * resolveImageZoomScale2(opening, getImageZoomScales2(naturalSize, viewportSize));
    if (stageHeight > viewportSize.height)
      center.current = { x: 0.5, y: viewportSize.height / 2 / stageHeight };
    setOpeningZoom(opening);
  }, [naturalSize, openingWidth, openingZoom, viewportSize, zoom]);
  const shownZoom = zoom ?? openingZoom ?? "fit";
  const scale = scales ? resolveImageZoomScale2(shownZoom, scales) : undefined;
  function setZoom(next) {
    setZoomState(next);
    setOpeningZoom(next);
    onZoomChange?.(next);
  }
  return /* @__PURE__ */ jsxs2("div", {
    "data-slot": "diagram-viewer",
    "data-scroll": "none",
    "data-density": density,
    "data-zoom": shownZoom,
    className: "flex size-full min-h-0 min-w-0 flex-1 flex-col gap-2",
    children: [
      hasToolbar && /* @__PURE__ */ jsxs2("div", {
        ref: toolbarContainerRef,
        className: "flex min-w-0 shrink-0 items-center gap-2",
        children: [
          toolbarOverflow.left && /* @__PURE__ */ jsx2(Button2, {
            type: "button",
            variant: "outline",
            size: "icon-sm",
            hitArea: "large",
            density,
            "aria-label": "Scroll toolbar left",
            className: "shrink-0",
            onClick: () => scrollToolbar(-120),
            children: /* @__PURE__ */ jsx2(ChevronLeftIcon, {})
          }),
          /* @__PURE__ */ jsxs2("div", {
            ref: toolbarRef,
            "data-slot": "diagram-viewer-toolbar",
            onScroll: updateToolbarOverflow,
            style: toolbarMaskImage ? { maskImage: toolbarMaskImage, WebkitMaskImage: toolbarMaskImage } : undefined,
            className: "flex min-w-0 flex-1 flex-wrap items-center gap-2 *:shrink-0 [@media(max-height:280px)]:flex-nowrap [@media(max-height:280px)]:overflow-x-auto [@media(max-height:280px)]:[scrollbar-width:none] [@media(max-height:280px)]:[&::-webkit-scrollbar]:hidden",
            children: [
              showZoomControl && /* @__PURE__ */ jsx2(ImageZoomControl2, {
                zoom: shownZoom,
                scale,
                scales,
                onZoomChange: setZoom,
                density
              }),
              toolbar
            ]
          }),
          toolbarOverflow.right && /* @__PURE__ */ jsx2(Button2, {
            type: "button",
            variant: "outline",
            size: "icon-sm",
            hitArea: "large",
            density,
            "aria-label": "Scroll toolbar right",
            className: "shrink-0",
            onClick: () => scrollToolbar(120),
            children: /* @__PURE__ */ jsx2(ChevronRightIcon, {})
          })
        ]
      }),
      /* @__PURE__ */ jsx2(ImageViewport, {
        label,
        zoom: shownZoom,
        naturalSize,
        center,
        viewportRef: mergedStageRef,
        onZoomChange: setZoom,
        onStageKeyDown,
        stageKeyShortcuts,
        children: /* @__PURE__ */ jsx2("div", {
          "data-slot": "diagram-viewer-frame",
          className: "size-full bg-card",
          children: surface
        })
      })
    ]
  });
}

export { getDiagramSvgSize2, prepareDiagramSvg2, DiagramSurface2, DiagramViewer2, DiagramViewerFrame };
