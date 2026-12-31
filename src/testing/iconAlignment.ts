/** An icon that does not stand on the first line of the text beside it. */
export interface IMisalignedIcon {
  icon: Element;
  /** The text the icon belongs to. */
  text: string;
  /** How far the icon's centre is below (positive) or above (negative) the middle of the first line, in pixels. */
  offset: number;
}

export interface IIconAlignmentOptions {
  /**
   * The largest accepted distance in pixels. Defaults to 1.25: browsers round the height of each font to whole pixels, so
   * two text sizes on one baseline can put a well-placed icon slightly more than a pixel from the smaller one.
   */
  tolerance?: number;
  /** Icons to leave out, such as those of a layout that centres a picture on purpose. */
  ignore?: string;
}

interface ITextLine {
  node: Text;
  rect: DOMRect;
}

/** Larger graphics are pictures, not icons of a line of text. */
const MAX_ICON_SIZE = 24;
/** A box this large around an icon is a picture tile beside the text, like an avatar. */
const MIN_TILE_SIZE = 28;
/**
 * Icons that belong to the whole block on purpose: `IconText` with `align="center"`, the arrow at the end of an item, and a
 * mark laid over another icon.
 */
const CENTRED =
  "[data-slot=icon-text][data-align=center], [data-slot=item-media]:last-child:not(:first-child), [data-slot=item-actions] > svg, [data-slot=tree-item-status-marker]";
/** Controls whose icons belong to the control itself, including select scroll arrows over the list. */
const CONTROL =
  "button, a, input, select, textarea, summary, [role=button], [role=checkbox], [role=radio], [role=switch], [data-slot=select-scroll-up-button], [data-slot=select-scroll-down-button]";
/** Controls whose label is not the text of an icon outside them. A link is left out: it is often the text of a row. */
const LABELLED_CONTROL = "button, select, textarea, [role=button]";

function isShown(element: Element): boolean {
  return element.checkVisibility({ opacityProperty: true, visibilityProperty: true });
}

/** The lines of text inside an element, without text that only a screen reader gets. */
function getTextLines(root: Element): ITextLine[] {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const lines: ITextLine[] = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!(node instanceof Text) || !node.data.trim() || !node.parentElement || !isShown(node.parentElement)) continue;
    if (node.parentElement.closest("svg, .sr-only")) continue;
    range.selectNodeContents(node);
    for (const rect of range.getClientRects()) if (rect.width > 1 && rect.height > 1) lines.push({ node, rect });
  }
  return lines;
}

const canvas = typeof document === "undefined" ? null : document.createElement("canvas");

/** The middle of a line: from the middle of its box to the middle of its capitals, which fonts place differently. */
function getMiddle({ node, rect }: ITextLine): readonly [number, number] {
  const box = rect.top + rect.height / 2;
  const context = canvas?.getContext("2d");
  if (!context || !node.parentElement) return [box, box];
  const { fontStyle, fontWeight, fontSize, fontFamily } = getComputedStyle(node.parentElement);
  context.font = `${fontStyle} ${fontWeight} ${fontSize} ${fontFamily}`;
  const { fontBoundingBoxAscent, actualBoundingBoxAscent } = context.measureText("H");
  const capitals = rect.top + fontBoundingBoxAscent - actualBoundingBoxAscent / 2;
  return [Math.min(box, capitals), Math.max(box, capitals)];
}

/** The nearest ancestor that also holds text beside the icon, with the part of it that holds the nearest text. */
function findTextBeside(icon: Element, root: Element): ITextLine[] {
  const iconRect = icon.getBoundingClientRect();
  let inner = icon;
  for (let outer = icon.parentElement; outer; inner = outer, outer = outer.parentElement) {
    const box = inner.getBoundingClientRect();
    if (Math.min(box.width, box.height) >= MIN_TILE_SIZE) return [];
    const parts = [...outer.childNodes].filter((child) => {
      // A count or a badge laid over the icon has a place of its own.
      return child !== inner && !(child instanceof Element && getComputedStyle(child).position === "absolute");
    });
    const columns = parts
      .map((part): ITextLine[] => {
        if (part instanceof Element) return getTextLines(part);
        return part instanceof Text ? getTextLines(outer).filter(({ node }) => node === part) : [];
      })
      .filter((lines) => lines.length > 0);
    if (columns.length > 0) {
      const beside = columns
        .map((lines) => {
          const left = Math.min(...lines.map(({ rect }) => rect.left));
          const right = Math.max(...lines.map(({ rect }) => rect.right));
          const top = Math.min(...lines.map(({ rect }) => rect.top));
          const bottom = Math.max(...lines.map(({ rect }) => rect.bottom));
          const isBeside =
            top < iconRect.bottom &&
            bottom > iconRect.top &&
            (left >= iconRect.right - 1 || right <= iconRect.left + 1);
          return { lines, isBeside, distance: Math.max(left - iconRect.right, iconRect.left - right) };
        })
        .filter(({ isBeside }) => isBeside)
        .sort((first, second) => first.distance - second.distance);
      return (beside[0]?.lines ?? []).filter(({ node }) => {
        const control = node.parentElement?.closest(LABELLED_CONTROL);
        return !control || control.contains(icon);
      });
    }
    if (outer === root || outer.matches(CONTROL)) return [];
  }
  return [];
}

/** Whether an icon and its text are turned or slanted together, so that their boxes on the screen say nothing. */
function isTilted(icon: Element, text: Text): boolean {
  let shared = icon.parentElement;
  while (shared && !shared.contains(text)) shared = shared.parentElement;
  for (let element = shared; element; element = element.parentElement) {
    const { rotate, transform } = getComputedStyle(element);
    if (rotate !== "none") return true;
    if (transform === "none") continue;
    const { b, c } = new DOMMatrixReadOnly(transform);
    if (Math.abs(b) > 0.001 || Math.abs(c) > 0.001) return true;
  }
  return false;
}

/** Finds the icons in an element that do not stand on the first line of the text beside them. */
export function findMisalignedIcons(
  root: Element,
  { tolerance = 1.25, ignore }: IIconAlignmentOptions = {},
): IMisalignedIcon[] {
  return [...root.querySelectorAll("svg")].flatMap((icon) => {
    const { width, height, top } = icon.getBoundingClientRect();
    if (width === 0 || width > MAX_ICON_SIZE || height > MAX_ICON_SIZE || !isShown(icon)) return [];
    // A screen reader's copy of a control is clipped to a pixel, so its icon stands beside no visible text.
    if (icon.closest(".sr-only") || icon.closest(CENTRED) || (ignore && icon.closest(ignore))) return [];
    const lines = findTextBeside(icon, root);
    const first = lines.reduce<ITextLine | undefined>(
      (highest, line) => (!highest || line.rect.top < highest.rect.top ? line : highest),
      undefined,
    );
    if (!first) return [];
    const [start, end] = getMiddle(first);
    const centre = top + height / 2;
    const offset = centre < start ? centre - start : centre > end ? centre - end : 0;
    return Math.abs(offset) > tolerance && !isTilted(icon, first.node)
      ? [{ icon, text: first.node.data.trim(), offset }]
      : [];
  });
}

/** Fails with a list of every icon in an element that left the first line of its text. For a browser with layout. */
export function assertIconAlignment(root: Element, options?: IIconAlignmentOptions): void {
  const misaligned = findMisalignedIcons(root, options);
  if (misaligned.length === 0) return;
  const list = misaligned.map(
    ({ icon, text, offset }) =>
      `- ${icon.getAttribute("class") ?? "svg"} is ${Math.abs(offset).toFixed(1)}px ${offset > 0 ? "below" : "above"} the first line of "${text.slice(0, 60)}"`,
  );
  throw new Error(`Icons must stand on the first line of their text. Use IconText or IconSlot.\n${list.join("\n")}`);
}
