// src/testing/iconAlignment.ts
var MAX_ICON_SIZE = 24;
var MIN_TILE_SIZE = 28;
var CENTRED = "[data-slot=icon-text][data-align=center], [data-slot=item-media]:last-child:not(:first-child), [data-slot=item-actions] > svg, [data-slot=tree-item-status-marker]";
var CONTROL = "button, a, input, select, textarea, summary, [role=button], [role=checkbox], [role=radio], [role=switch], [data-slot=select-scroll-up-button], [data-slot=select-scroll-down-button]";
var LABELLED_CONTROL = "button, select, textarea, [role=button]";
function isShown(element) {
  return element.checkVisibility({ opacityProperty: true, visibilityProperty: true });
}
function getTextLines(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const lines = [];
  for (let node = walker.nextNode();node; node = walker.nextNode()) {
    if (!(node instanceof Text) || !node.data.trim() || !node.parentElement || !isShown(node.parentElement))
      continue;
    if (node.parentElement.closest("svg, .sr-only"))
      continue;
    range.selectNodeContents(node);
    for (const rect of range.getClientRects())
      if (rect.width > 1 && rect.height > 1)
        lines.push({ node, rect });
  }
  return lines;
}
var canvas = typeof document === "undefined" ? null : document.createElement("canvas");
function getMiddle({ node, rect }) {
  const box = rect.top + rect.height / 2;
  const context = canvas?.getContext("2d");
  if (!context || !node.parentElement)
    return [box, box];
  const { fontStyle, fontWeight, fontSize, fontFamily } = getComputedStyle(node.parentElement);
  context.font = `${fontStyle} ${fontWeight} ${fontSize} ${fontFamily}`;
  const { fontBoundingBoxAscent, actualBoundingBoxAscent } = context.measureText("H");
  const capitals = rect.top + fontBoundingBoxAscent - actualBoundingBoxAscent / 2;
  return [Math.min(box, capitals), Math.max(box, capitals)];
}
function findTextBeside(icon, root) {
  const iconRect = icon.getBoundingClientRect();
  let inner = icon;
  for (let outer = icon.parentElement;outer; inner = outer, outer = outer.parentElement) {
    const box = inner.getBoundingClientRect();
    if (Math.min(box.width, box.height) >= MIN_TILE_SIZE)
      return [];
    const parts = [...outer.childNodes].filter((child) => {
      return child !== inner && !(child instanceof Element && getComputedStyle(child).position === "absolute");
    });
    const columns = parts.map((part) => {
      if (part instanceof Element)
        return getTextLines(part);
      return part instanceof Text ? getTextLines(outer).filter(({ node }) => node === part) : [];
    }).filter((lines) => lines.length > 0);
    if (columns.length > 0) {
      const beside = columns.map((lines) => {
        const left = Math.min(...lines.map(({ rect }) => rect.left));
        const right = Math.max(...lines.map(({ rect }) => rect.right));
        const top = Math.min(...lines.map(({ rect }) => rect.top));
        const bottom = Math.max(...lines.map(({ rect }) => rect.bottom));
        const isBeside = top < iconRect.bottom && bottom > iconRect.top && (left >= iconRect.right - 1 || right <= iconRect.left + 1);
        return { lines, isBeside, distance: Math.max(left - iconRect.right, iconRect.left - right) };
      }).filter(({ isBeside }) => isBeside).sort((first, second) => first.distance - second.distance);
      return (beside[0]?.lines ?? []).filter(({ node }) => {
        const control = node.parentElement?.closest(LABELLED_CONTROL);
        return !control || control.contains(icon);
      });
    }
    if (outer === root || outer.matches(CONTROL))
      return [];
  }
  return [];
}
function isTilted(icon, text) {
  let shared = icon.parentElement;
  while (shared && !shared.contains(text))
    shared = shared.parentElement;
  for (let element = shared;element; element = element.parentElement) {
    const { rotate, transform } = getComputedStyle(element);
    if (rotate !== "none")
      return true;
    if (transform === "none")
      continue;
    const { b, c } = new DOMMatrixReadOnly(transform);
    if (Math.abs(b) > 0.001 || Math.abs(c) > 0.001)
      return true;
  }
  return false;
}
function findMisalignedIcons(root, { tolerance = 1.25, ignore } = {}) {
  return [...root.querySelectorAll("svg")].flatMap((icon) => {
    const { width, height, top } = icon.getBoundingClientRect();
    if (width === 0 || width > MAX_ICON_SIZE || height > MAX_ICON_SIZE || !isShown(icon))
      return [];
    if (icon.closest(".sr-only") || icon.closest(CENTRED) || ignore && icon.closest(ignore))
      return [];
    const lines = findTextBeside(icon, root);
    const first = lines.reduce((highest, line) => !highest || line.rect.top < highest.rect.top ? line : highest, undefined);
    if (!first)
      return [];
    const [start, end] = getMiddle(first);
    const centre = top + height / 2;
    const offset = centre < start ? centre - start : centre > end ? centre - end : 0;
    return Math.abs(offset) > tolerance && !isTilted(icon, first.node) ? [{ icon, text: first.node.data.trim(), offset }] : [];
  });
}
function assertIconAlignment(root, options) {
  const misaligned = findMisalignedIcons(root, options);
  if (misaligned.length === 0)
    return;
  const list = misaligned.map(({ icon, text, offset }) => `- ${icon.getAttribute("class") ?? "svg"} is ${Math.abs(offset).toFixed(1)}px ${offset > 0 ? "below" : "above"} the first line of "${text.slice(0, 60)}"`);
  throw new Error(`Icons must stand on the first line of their text. Use IconText or IconSlot.
${list.join(`
`)}`);
}
export {
  assertIconAlignment,
  findMisalignedIcons
};
