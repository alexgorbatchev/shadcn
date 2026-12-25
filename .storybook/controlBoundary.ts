type Rgb = readonly [number, number, number];

/** WCAG 1.4.11: the visual boundary that identifies an interactive control needs 3:1 against the surface around it. */
export const minimumBoundaryContrast = 3;

// Below this a border or fill is indistinguishable from the surface, so the control has no boundary at all.
const invisibleContrast = 1.1;

const textButtonSelector = '[data-slot="button"], [data-slot="toolbar-button"], [data-slot="toolbar-link"]';

let paintContext: CanvasRenderingContext2D | undefined;
const paintCache = new Map<string, Rgb>();

function getPaintContext(): CanvasRenderingContext2D {
  if (paintContext) return paintContext;
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("A 2D canvas context is required to measure colours.");
  paintContext = context;
  return context;
}

// Resolves any CSS colour, including translucent and color-mix() values, to the sRGB pixel it paints over `under`.
export function paint(color: string, under: Rgb): Rgb {
  const key = `${color}|${under[0]},${under[1]},${under[2]}`;
  const cached = paintCache.get(key);
  if (cached) return cached;
  const context = getPaintContext();
  context.fillStyle = `rgb(${under.join(" ")})`;
  context.fillRect(0, 0, 1, 1);
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [red = 0, green = 0, blue = 0] = context.getImageData(0, 0, 1, 1).data;
  const result: Rgb = [red, green, blue];
  if (paintCache.size > 4096) paintCache.clear();
  paintCache.set(key, result);
  return result;
}

function luminance([red, green, blue]: Rgb): number {
  const channel = (value: number): number => {
    const srgb = value / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(red) + 0.7152 * channel(green) + 0.0722 * channel(blue);
}

export function contrast(first: Rgb, second: Rgb): number {
  const [lighter = 0, darker = 0] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

// The surface a control sits on: the ancestors' backgrounds, composited down to the first opaque one.
export function surfaceBehind(element: Element): Rgb {
  const layers: string[] = [];
  for (let node = element.parentElement; node; node = node.parentElement) {
    const background = getComputedStyle(node).backgroundColor;
    layers.push(background);
    if (paint(background, [0, 0, 0]).join() === paint(background, [255, 255, 255]).join()) break;
  }
  return layers.reduceRight<Rgb>((under, layer) => paint(layer, under), [255, 255, 255]);
}

// The strongest drawn edge of one box: any border side (grouped buttons drop the edge they share with a neighbour)
// or its outline.
function edgeContrast(style: CSSStyleDeclaration, surface: Rgb): number {
  const edges = (["top", "right", "bottom", "left"] as const).map((side) => ({
    width: style.getPropertyValue(`border-${side}-width`),
    style: style.getPropertyValue(`border-${side}-style`),
    color: style.getPropertyValue(`border-${side}-color`),
  }));
  edges.push({ width: style.outlineWidth, style: style.outlineStyle, color: style.outlineColor });
  return edges
    .filter((edge) => Number.parseFloat(edge.width) > 0 && edge.style !== "none")
    .reduce((strongest, edge) => Math.max(strongest, contrast(paint(edge.color, surface), surface)), 1);
}

// A wrapper that hugs the control, such as an image marker badge's outlined holder, draws the control's edge.
function hugsControl(wrapper: Element, control: DOMRect): boolean {
  const box = wrapper.getBoundingClientRect();
  return (
    Math.abs(box.left - control.left) <= 1 &&
    Math.abs(box.top - control.top) <= 1 &&
    Math.abs(box.right - control.right) <= 1 &&
    Math.abs(box.bottom - control.bottom) <= 1
  );
}

/** The strongest of a control's edges (its own or a hugging wrapper's) and its fill, against the surface behind it. */
export function boundaryContrast(element: Element): number {
  const style = getComputedStyle(element);
  const surface = surfaceBehind(element);
  const box = element.getBoundingClientRect();
  let edge = edgeContrast(style, surface);
  for (let node = element.parentElement; node && hugsControl(node, box); node = node.parentElement) {
    edge = Math.max(edge, edgeContrast(getComputedStyle(node), surface));
  }
  const fill = contrast(paint(style.backgroundColor, surface), surface);
  return Math.max(edge, fill);
}

interface IShadowRing {
  color: string;
  spread: number;
}

// Splits a computed box-shadow list on its top-level commas; colour functions carry commas of their own.
function shadowLayers(boxShadow: string): string[] {
  const layers: string[] = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < boxShadow.length; index += 1) {
    const character = boxShadow[index];
    if (character === "(") depth += 1;
    else if (character === ")") depth -= 1;
    else if (character === "," && depth === 0) {
      layers.push(boxShadow.slice(start, index).trim());
      start = index + 1;
    }
  }
  layers.push(boxShadow.slice(start).trim());
  return layers.filter((layer) => layer !== "" && layer !== "none");
}

// The outer, unblurred, unshifted shadows: the solid rings a focus indicator draws around the box, in paint order.
function solidRings(boxShadow: string): IShadowRing[] {
  return shadowLayers(boxShadow).flatMap((layer) => {
    const match = /^(.*?)\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px$/.exec(layer);
    if (!match) return [];
    const [, color = "", x = "", y = "", blur = "", spread = ""] = match;
    const isSolidRing = Number(x) === 0 && Number(y) === 0 && Number(blur) === 0 && Number(spread) > 0;
    return isSolidRing ? [{ color, spread: Number(spread) }] : [];
  });
}

/**
 * Measures a focused control's box-shadow focus indicator from the inside out: the contrast of the control's painted
 * edge (its border over its fill) against the first ring band, of each band against the next, and of the last band
 * against the surface behind the control. A ring the colour of the fill it touches measures 1 at that step.
 */
export function focusIndicatorContrasts(element: Element): number[] {
  const style = getComputedStyle(element);
  const surface = surfaceBehind(element);
  const fill = paint(style.backgroundColor, surface);
  const edge = Number.parseFloat(style.borderTopWidth) > 0 ? paint(style.borderTopColor, fill) : fill;
  const rings = solidRings(style.boxShadow);
  // Each band between consecutive spreads shows the first-listed ring that reaches it; earlier shadows paint on top.
  const spreads = [...new Set(rings.map((ring) => ring.spread))].sort((first, second) => first - second);
  const bands = spreads.map((spread) => {
    const ring = rings.find((candidate) => candidate.spread >= spread);
    return ring ? paint(ring.color, surface) : surface;
  });
  const colors = [edge, ...bands, surface];
  return colors.slice(1).map((color, index) => contrast(colors[index] ?? color, color));
}

// Visible text, as opposed to an icon with an accessible name or a visually hidden label.
function hasVisibleText(element: Element): boolean {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent?.trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const rect = range.getBoundingClientRect();
    if (rect.width > 1 && rect.height > 1) return true;
  }
  return false;
}

// A borderless text action is allowed only when it is styled as a link: underlined or in the link colour.
function looksLikeLink(element: Element): boolean {
  const style = getComputedStyle(element);
  if (style.textDecorationLine.includes("underline")) return true;
  const probe = document.createElement("span");
  probe.className = "text-primary";
  element.append(probe);
  const linkColor = getComputedStyle(probe).color;
  probe.remove();
  return style.color === linkColor;
}

// A column header's sort button keeps the header's text style; its visible sort icon identifies it as a control,
// as an icon identifies a borderless icon button.
function isColumnHeaderSortButton(element: Element): boolean {
  if (!element.closest('th, [role="columnheader"]')) return false;
  return Array.from(element.querySelectorAll("svg")).some((icon) => {
    const box = icon.getBoundingClientRect();
    return box.width > 1 && box.height > 1;
  });
}

/**
 * Lists the labels of rendered text buttons that read as plain text: no visible border, no fill distinct from the
 * surface, and no link styling. Icon-only buttons are exempt; their icon identifies them as controls. So are column
 * header buttons that show a sort icon.
 */
export function findBorderlessTextButtons(root: ParentNode): string[] {
  return Array.from(root.querySelectorAll(textButtonSelector))
    .filter((element) => element.checkVisibility({ visibilityProperty: true, opacityProperty: true }))
    .filter((element) => !element.matches("[data-disabled], :disabled"))
    .filter(hasVisibleText)
    .filter((element) => !isColumnHeaderSortButton(element))
    .filter((element) => boundaryContrast(element) < invisibleContrast && !looksLikeLink(element))
    .map((element) => element.textContent?.trim() ?? "");
}
