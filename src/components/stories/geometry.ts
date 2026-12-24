/** The box of an element's first character, as tall as its line of text. */
export function getFirstLine(element: Element): DOMRect {
  const walker = element.ownerDocument.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  let text = walker.nextNode();
  while (text && !text.textContent?.trim()) text = walker.nextNode();
  if (!text) throw new Error("The element has no text");
  const range = element.ownerDocument.createRange();
  range.setStart(text, 0);
  range.setEnd(text, 1);
  return range.getBoundingClientRect();
}

export function getMiddle({ top, height }: DOMRect): number {
  return top + height / 2;
}

/** How far the middle of an icon or a control is from the middle of the first line of a text. */
export function getOffsetFromFirstLine(mark: Element, text: Element): number {
  return Math.abs(getMiddle(mark.getBoundingClientRect()) - getMiddle(getFirstLine(text)));
}
